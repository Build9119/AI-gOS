package integrations

// ObservabilityBackend abstracts telemetry sinks (metrics, traces, logs) so the
// AI-GOS governance plane can emit OTLP and vendor-native data to any backend.
type ObservabilityBackend struct {
	ID       string   `json:"id"`
	Name     string   `json:"name"`
	Protocol Protocol `json:"protocol"`
	Metrics  bool     `json:"metrics"`
	Traces   bool     `json:"traces"`
	Logs     bool     `json:"logs"`
	Alerting bool     `json:"alerting"`
}

// WellKnownObservability lists certified telemetry backends.
func WellKnownObservability() []ObservabilityBackend {
	return []ObservabilityBackend{
		{ID: "prometheus", Name: "Prometheus", Protocol: ProtoREST, Metrics: true},
		{ID: "grafana", Name: "Grafana", Protocol: ProtoREST, Metrics: true, Alerting: true},
		{ID: "opentelemetry", Name: "OpenTelemetry Collector", Protocol: ProtoOTel, Metrics: true, Traces: true, Logs: true},
		{ID: "jaeger", Name: "Jaeger", Protocol: ProtoOTel, Traces: true},
		{ID: "tempo", Name: "Tempo", Protocol: ProtoOTel, Traces: true},
		{ID: "loki", Name: "Loki", Protocol: ProtoREST, Logs: true},
		{ID: "datadog", Name: "Datadog", Protocol: ProtoREST, Metrics: true, Traces: true, Logs: true, Alerting: true},
		{ID: "new-relic", Name: "New Relic", Protocol: ProtoREST, Metrics: true, Traces: true, Logs: true},
	}
}

// MessageBroker abstracts event streaming for the event engine.
type MessageBroker struct {
	ID       string   `json:"id"`
	Name     string   `json:"name"`
	Protocol Protocol `json:"protocol"`
	SelfHosted bool   `json:"self_hosted"`
}

// WellKnownBrokers lists certified messaging backends.
func WellKnownBrokers() []MessageBroker {
	return []MessageBroker{
		{ID: "kafka", Name: "Apache Kafka", Protocol: ProtoApacheKafka, SelfHosted: true},
		{ID: "rabbitmq", Name: "RabbitMQ", Protocol: ProtoAMQP, SelfHosted: true},
		{ID: "nats", Name: "NATS", Protocol: ProtoNATS, SelfHosted: true},
	}
}

// WorkflowEngine abstracts external orchestration for human-in-the-loop flows.
type WorkflowEngine struct {
	ID       string `json:"id"`
	Name     string `json:"name"`
	Protocol Protocol `json:"protocol"`
	BPMN     bool   `json:"bpmn"`
	SelfHosted bool  `json:"self_hosted"`
}

// WellKnownWorkflowEngines lists certified workflow backends.
func WellKnownWorkflowEngines() []WorkflowEngine {
	return []WorkflowEngine{
		{ID: "temporal", Name: "Temporal", Protocol: ProtoGRPC, SelfHosted: true},
		{ID: "camunda", Name: "Camunda", Protocol: ProtoREST, BPMN: true, SelfHosted: true},
		{ID: "n8n", Name: "n8n", Protocol: ProtoWebhook, SelfHosted: true},
	}
}
