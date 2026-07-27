package shared

import (
	"encoding/json"
	"fmt"
	"net/http"
	"sync"
	"time"
)

// Simple metrics registry for Go services
type MetricsRegistry struct {
	mu         sync.RWMutex
	counters   map[string]int64
	gauges     map[string]float64
	latencies  map[string][]time.Duration
	startTime  time.Time
}

var DefaultRegistry = &MetricsRegistry{
	counters:  make(map[string]int64),
	gauges:    make(map[string]float64),
	latencies: make(map[string][]time.Duration),
	startTime: time.Now(),
}

func (r *MetricsRegistry) Incr(counter string) {
	r.mu.Lock(); defer r.mu.Unlock()
	r.counters[counter]++
}

func (r *MetricsRegistry) SetGauge(gauge string, val float64) {
	r.mu.Lock(); defer r.mu.Unlock()
	r.gauges[gauge] = val
}

func (r *MetricsRegistry) RecordLatency(op string, d time.Duration) {
	r.mu.Lock(); defer r.mu.Unlock()
	r.latencies[op] = append(r.latencies[op], d)
	if len(r.latencies[op]) > 1000 {
		r.latencies[op] = r.latencies[op][len(r.latencies[op])-1000:]
	}
}

func (r *MetricsRegistry) Snapshot() map[string]interface{} {
	r.mu.RLock(); defer r.mu.RUnlock()
	out := map[string]interface{}{
		"uptime_seconds": time.Since(r.startTime).Seconds(),
		"counters":       r.counters,
		"gauges":         r.gauges,
	}
	latAvg := map[string]float64{}
	for op, vals := range r.latencies {
		if len(vals) > 0 {
			var total time.Duration
			for _, v := range vals { total += v }
			latAvg[op] = total.Seconds() / float64(len(vals)) * 1000
		}
	}
	out["latency_ms_avg"] = latAvg
	return out
}

// Prometheus-style text format output
func (r *MetricsRegistry) PrometheusText() string {
	snap := r.Snapshot()
	var out string
	out += fmt.Sprintf("# HELP ai_gos_uptime_seconds Service uptime\n")
	out += fmt.Sprintf("# TYPE ai_gos_uptime_seconds gauge\n")
	out += fmt.Sprintf("ai_gos_uptime_seconds %v\n", snap["uptime_seconds"])

	if counters, ok := snap["counters"].(map[string]int64); ok {
		for k, v := range counters {
			out += fmt.Sprintf("# HELP ai_gos_%s_total %s counter\n", k, k)
			out += fmt.Sprintf("# TYPE ai_gos_%s_total counter\n", k)
			out += fmt.Sprintf("ai_gos_%s_total %d\n", k, v)
		}
	}
	return out
}

// HTTP handler for /metrics endpoint
func MetricsHandler() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/plain; charset=utf-8")
		w.WriteHeader(http.StatusOK)
		fmt.Fprint(w, DefaultRegistry.PrometheusText())
	}
}

// HTTP handler for /health endpoint
func HealthHandler(service string) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]interface{}{
			"status":  "ok",
			"service": service,
			"uptime":  time.Since(DefaultRegistry.startTime).Seconds(),
		})
	}
}
