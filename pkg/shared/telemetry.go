package shared

import (
	"context"
	"log"
	"log/slog"
	"os"
	"time"

	"go.opentelemetry.io/otel"
	"go.opentelemetry.io/otel/attribute"
	"go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp"
	"go.opentelemetry.io/otel/sdk/resource"
	"go.opentelemetry.io/otel/sdk/trace"
	semconv "go.opentelemetry.io/otel/semconv/v1.4.0"
)

// ─── Logger ───────────────────────────────────────────────────────────────

type Logger struct {
	*slog.Logger
}

func NewLogger(service string) *Logger {
	level := slog.LevelInfo
	if os.Getenv("DEBUG") == "true" {
		level = slog.LevelDebug
	}
	return &Logger{
		slog.New(slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{
			Level: level,
			ReplaceAttr: func(groups []string, a slog.Attr) slog.Attr {
				if a.Key == slog.TimeKey {
					return slog.String("timestamp", time.Now().Format(time.RFC3339))
				}
				return a
			},
		})).With("service", service),
	}
}

// ─── OpenTelemetry Tracing ────────────────────────────────────────────────

func InitTracer(serviceName, otlpEndpoint string) (*trace.TracerProvider, error) {
	if otlpEndpoint == "" {
		otlpEndpoint = os.Getenv("OTEL_EXPORTER_OTLP_ENDPOINT")
	}
	if otlpEndpoint == "" {
		log.Println("OpenTelemetry disabled (no OTEL_EXPORTER_OTLP_ENDPOINT)")
		return nil, nil
	}

	exporter, err := otlptracehttp.New(context.Background(),
		otlptracehttp.WithEndpoint(otlpEndpoint),
		otlptracehttp.WithInsecure(),
	)
	if err != nil {
		return nil, err
	}

	res := resource.NewWithAttributes(
		semconv.SchemaURL,
		semconv.ServiceNameKey.String(serviceName),
		attribute.String("environment", os.Getenv("ENVIRONMENT")),
	)

	tp := trace.NewTracerProvider(
		trace.WithBatcher(exporter),
		trace.WithResource(res),
		trace.WithSampler(trace.AlwaysSample()),
	)

	otel.SetTracerProvider(tp)
	return tp, nil
}

// ─── Metrics helpers (Prometheus-ready) ───────────────────────────────────

var serviceStartTime = time.Now()

func GetUptime() time.Duration {
	return time.Since(serviceStartTime)
}

func UptimeSeconds() float64 {
	return GetUptime().Seconds()
}