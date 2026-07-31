package integrations

// allIntegrations returns the complete enterprise integration catalog across
// all 18 ecosystem categories. Vendor-neutral by design: each entry declares
// its protocols and capabilities so the platform can discover, govern, and
// orchestrate any third-party system without hard SDK dependencies.
func allIntegrations() []Integration {
	return []Integration{
		// ---------------------------------------------------------------
		// 1. Model Providers (LLM inference / embeddings / function calling)
		// ---------------------------------------------------------------
		{ID: "openai", Name: "OpenAI", Provider: "OpenAI", Category: CategoryModelProvider,
			Protocols: []Protocol{ProtoREST, ProtoRESTAuthOAuth}, Capabilities: []Capability{CapInference, CapEmbeddings, CapFunctionCalling}, Status: "certified",
			Description: "GPT-4o / GPT-4.1 / o-series chat, completions, embeddings, function calling, and structured outputs."},
		{ID: "anthropic", Name: "Anthropic Claude", Provider: "Anthropic", Category: CategoryModelProvider,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapInference, CapFunctionCalling}, Status: "certified",
			Description: "Claude 3.x / 4.x chat with extended tool use and computer-use capabilities."},
		{ID: "google-gemini", Name: "Google Gemini", Provider: "Google", Category: CategoryModelProvider,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapInference, CapEmbeddings, CapFunctionCalling}, Status: "certified",
			Description: "Gemini 2.x models via Generative Language API, including 1M-token context."},
		{ID: "meta-llama", Name: "Meta Llama", Provider: "Meta", Category: CategoryModelProvider,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapInference}, Status: "certified",
			Description: "Llama 3.x family served via self-hosted or managed endpoints (Together, Fireworks)."},
		{ID: "mistral", Name: "Mistral AI", Provider: "Mistral", Category: CategoryModelProvider,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapInference, CapFunctionCalling}, Status: "certified",
			Description: "Mistral Large / Medium / Small and Codestral, European-hosted options available."},
		{ID: "cohere", Name: "Cohere", Provider: "Cohere", Category: CategoryModelProvider,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapInference, CapEmbeddings}, Status: "certified",
			Description: "Command R+ generation plus embed and rerank models for RAG pipelines."},
		{ID: "xai-grok", Name: "xAI Grok", Provider: "xAI", Category: CategoryModelProvider,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapInference}, Status: "beta",
			Description: "Grok series via xAI API."},
		{ID: "ollama", Name: "Ollama", Provider: "Ollama", Category: CategoryModelProvider,
			Protocols: []Protocol{ProtoOllama}, Capabilities: []Capability{CapInference, CapEmbeddings}, Status: "certified", SelfHosted: true,
			Description: "Local open-weight model runtime for fully on-premise inference (Llama, Mistral, Qwen, Gemma)."},
		{ID: "vllm", Name: "vLLM", Provider: "vLLM", Category: CategoryModelProvider,
			Protocols: []Protocol{ProtovLLM}, Capabilities: []Capability{CapInference, CapFunctionCalling}, Status: "certified", SelfHosted: true,
			Description: "High-throughput self-hosted serving with an OpenAI-compatible API for open-weight models."},

		// ---------------------------------------------------------------
		// 2. Cloud Providers
		// ---------------------------------------------------------------
		{ID: "aws", Name: "AWS", Provider: "Amazon Web Services", Category: CategoryCloud,
			Protocols: []Protocol{ProtoREST, ProtoSDK}, Capabilities: []Capability{CapDiscovery, CapPolicies}, Status: "certified",
			Description: "Resource discovery (EC2, EKS, Lambda, S3, Bedrock), IAM policy sync, and governance tags."},
		{ID: "azure", Name: "Microsoft Azure", Provider: "Microsoft", Category: CategoryCloud,
			Protocols: []Protocol{ProtoREST, ProtoSDK}, Capabilities: []Capability{CapDiscovery, CapPolicies}, Status: "certified",
			Description: "Subscription discovery, OpenAI Service inventory, Microsoft Entra ID policy sync."},
		{ID: "gcp", Name: "Google Cloud", Provider: "Google", Category: CategoryCloud,
			Protocols: []Protocol{ProtoREST, ProtoSDK}, Capabilities: []Capability{CapDiscovery, CapPolicies}, Status: "certified",
			Description: "Project discovery, Vertex AI inventory, and Cloud Asset Inventory feed."},

		// ---------------------------------------------------------------
		// 3. Identity Providers (SSO, OIDC, SAML 2.0, SCIM)
		// ---------------------------------------------------------------
		{ID: "okta", Name: "Okta", Provider: "Okta", Category: CategoryIdentity,
			Protocols: []Protocol{ProtoOIDC, ProtoSAML, ProtoSCIM}, Capabilities: []Capability{CapSSO, CapSCIM, CapPolicies}, Status: "certified",
			Description: "Enterprise SSO, adaptive MFA, SCIM user provisioning, and group-based policy bindings."},
		{ID: "ping", Name: "Ping Identity", Provider: "Ping Identity", Category: CategoryIdentity,
			Protocols: []Protocol{ProtoOIDC, ProtoSAML, ProtoSCIM}, Capabilities: []Capability{CapSSO, CapSCIM}, Status: "certified",
			Description: "PingFederate / PingOne SSO and directory sync."},
		{ID: "keycloak", Name: "Keycloak", Provider: "Keycloak", Category: CategoryIdentity,
			Protocols: []Protocol{ProtoOIDC, ProtoSAML, ProtoSCIM}, Capabilities: []Capability{CapSSO, CapSCIM}, Status: "certified", SelfHosted: true,
			Description: "Open-source self-hosted IdP with realm federation and OIDC/SAML federation."},
		{ID: "azure-ad", Name: "Microsoft Entra ID", Provider: "Microsoft", Category: CategoryIdentity,
			Protocols: []Protocol{ProtoOIDC, ProtoSAML, ProtoSCIM}, Capabilities: []Capability{CapSSO, CapSCIM}, Status: "certified",
			Description: "Azure AD / Entra ID SSO, conditional access, and SCIM provisioning."},
		{ID: "google-workspace-id", Name: "Google Workspace", Provider: "Google", Category: CategoryIdentity,
			Protocols: []Protocol{ProtoOIDC, ProtoSCIM}, Capabilities: []Capability{CapSSO, CapSCIM}, Status: "certified",
			Description: "Workspace domain SSO and directory provisioning via Google Identity."},

		// ---------------------------------------------------------------
		// 4. AI Frameworks & Agent Orchestration
		// ---------------------------------------------------------------
		{ID: "langchain", Name: "LangChain", Provider: "LangChain", Category: CategoryAIFramework,
			Protocols: []Protocol{ProtoSDK}, Capabilities: []Capability{CapAgentFramework, CapOrchestration}, Status: "certified",
			Description: "Python/JS agent and RAG scaffolding; AI-GOS injects governance via instrumentation hooks."},
		{ID: "langgraph", Name: "LangGraph", Provider: "LangChain", Category: CategoryAIFramework,
			Protocols: []Protocol{ProtoSDK}, Capabilities: []Capability{CapAgentFramework, CapWorkflow}, Status: "certified",
			Description: "Stateful, durable agent graphs with checkpoints that integrate with audit trails."},
		{ID: "crewai", Name: "CrewAI", Provider: "CrewAI", Category: CategoryAIFramework,
			Protocols: []Protocol{ProtoSDK}, Capabilities: []Capability{CapAgentFramework}, Status: "certified",
			Description: "Role-based multi-agent crews for task delegation."},
		{ID: "autogen", Name: "AutoGen", Provider: "Microsoft", Category: CategoryAIFramework,
			Protocols: []Protocol{ProtoSDK}, Capabilities: []Capability{CapAgentFramework}, Status: "certified",
			Description: "Conversational multi-agent framework from Microsoft Research."},
		{ID: "semantic-kernel", Name: "Semantic Kernel", Provider: "Microsoft", Category: CategoryAIFramework,
			Protocols: []Protocol{ProtoSDK}, Capabilities: []Capability{CapAgentFramework, CapOrchestration}, Status: "certified",
			Description: "Enterprise SDK for orchestrating AI plugins and planners."},
		{ID: "haystack", Name: "Haystack", Provider: "deepset", Category: CategoryAIFramework,
			Protocols: []Protocol{ProtoSDK}, Capabilities: []Capability{CapAgentFramework}, Status: "beta",
			Description: "Modular NLP pipeline framework."},
		{ID: "llamaindex", Name: "LlamaIndex", Provider: "LlamaIndex", Category: CategoryAIFramework,
			Protocols: []Protocol{ProtoSDK}, Capabilities: []Capability{CapVectorSearch, CapAgentFramework}, Status: "certified",
			Description: "Data framework for RAG over enterprise knowledge sources."},
		{ID: "dspy", Name: "DSPy", Provider: "Stanford NLP", Category: CategoryAIFramework,
			Protocols: []Protocol{ProtoSDK}, Capabilities: []Capability{CapAgentFramework}, Status: "beta",
			Description: "Programmatic prompt-optimization framework."},

		// ---------------------------------------------------------------
		// 5. Vector Databases
		// ---------------------------------------------------------------
		{ID: "pinecone", Name: "Pinecone", Provider: "Pinecone", Category: CategoryVectorDB,
			Protocols: []Protocol{ProtoREST, ProtoSDK}, Capabilities: []Capability{CapVectorSearch}, Status: "certified",
			Description: "Managed vector database with metadata filtering for RAG governance."},
		{ID: "weaviate", Name: "Weaviate", Provider: "Weaviate", Category: CategoryVectorDB,
			Protocols: []Protocol{ProtoREST, ProtoGraphQL}, Capabilities: []Capability{CapVectorSearch}, Status: "certified", SelfHosted: true,
			Description: "Open-source vector store with hybrid search and modules."},
		{ID: "milvus", Name: "Milvus", Provider: "Zilliz", Category: CategoryVectorDB,
			Protocols: []Protocol{ProtoGRPC, ProtoSDK}, Capabilities: []Capability{CapVectorSearch}, Status: "certified", SelfHosted: true,
			Description: "Scalable vector database designed for billion-scale similarity search."},
		{ID: "qdrant", Name: "Qdrant", Provider: "Qdrant", Category: CategoryVectorDB,
			Protocols: []Protocol{ProtoREST, ProtoGRPC}, Capabilities: []Capability{CapVectorSearch}, Status: "certified", SelfHosted: true,
			Description: "Rust-based vector search engine with filtering and payloads."},
		{ID: "chroma", Name: "Chroma", Provider: "Chroma", Category: CategoryVectorDB,
			Protocols: []Protocol{ProtoREST, ProtoSDK}, Capabilities: []Capability{CapVectorSearch}, Status: "certified", SelfHosted: true,
			Description: "Embedding database, embedded-friendly for local AI apps."},

		// ---------------------------------------------------------------
		// 6. Databases & Data Stores
		// ---------------------------------------------------------------
		{ID: "postgres", Name: "PostgreSQL", Provider: "PostgreSQL", Category: CategoryDatabase,
			Protocols: []Protocol{ProtoSQL}, Capabilities: []Capability{CapDataWarehouse, CapVectorSearch}, Status: "certified", SelfHosted: true,
			Description: "Primary operational store; pgvector support for embedded RAG."},
		{ID: "redis", Name: "Redis", Provider: "Redis", Category: CategoryDatabase,
			Protocols: []Protocol{ProtoREST, ProtoSDK}, Capabilities: []Capability{CapVectorSearch, CapMessaging}, Status: "certified", SelfHosted: true,
			Description: "In-memory cache, Redis OM, and vector similarity (RediSearch)."},
		{ID: "mongodb", Name: "MongoDB", Provider: "MongoDB", Category: CategoryDatabase,
			Protocols: []Protocol{ProtoREST, ProtoSQL}, Capabilities: []Capability{CapDataWarehouse, CapVectorSearch}, Status: "certified", SelfHosted: true,
			Description: "Document store with Atlas Vector Search for AI metadata."},
		{ID: "elasticsearch", Name: "Elasticsearch", Provider: "Elastic", Category: CategoryDatabase,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapVectorSearch, CapLogs}, Status: "certified", SelfHosted: true,
			Description: "Search + dense vector retrieval; backing Elastic stack for audit search."},
		{ID: "snowflake", Name: "Snowflake", Provider: "Snowflake", Category: CategoryEnterpriseBiz,
			Protocols: []Protocol{ProtoSQL, ProtoREST}, Capabilities: []Capability{CapDataWarehouse}, Status: "certified",
			Description: "Cloud data warehouse; governance metadata warehouse for AI usage analytics."},
		{ID: "databricks", Name: "Databricks", Provider: "Databricks", Category: CategoryEnterpriseBiz,
			Protocols: []Protocol{ProtoREST, ProtoSQL}, Capabilities: []Capability{CapDataWarehouse}, Status: "certified",
			Description: "Lakehouse platform; model registry and MLOps integration."},

		// ---------------------------------------------------------------
		// 7. Observability (Metrics / Tracing / Logs)
		// ---------------------------------------------------------------
		{ID: "prometheus", Name: "Prometheus", Provider: "Prometheus", Category: CategoryObservability,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapMetrics}, Status: "certified", SelfHosted: true,
			Description: "Time-series metrics scraping for AI service telemetry."},
		{ID: "grafana", Name: "Grafana", Provider: "Grafana", Category: CategoryObservability,
			Protocols: []Protocol{ProtoREST, ProtoRESTAuthOAuth}, Capabilities: []Capability{CapMetrics, CapAlerting}, Status: "certified", SelfHosted: true,
			Description: "Unified dashboards and alerting for governance KPIs."},
		{ID: "opentelemetry", Name: "OpenTelemetry", Provider: "CNCF", Category: CategoryObservability,
			Protocols: []Protocol{ProtoOTel}, Capabilities: []Capability{CapMetrics, CapTracing, CapLogs}, Status: "certified", SelfHosted: true,
			Description: "Vendor-neutral telemetry collector and instrumentation standard."},
		{ID: "jaeger", Name: "Jaeger", Provider: "CNCF", Category: CategoryObservability,
			Protocols: []Protocol{ProtoOTel, ProtoREST}, Capabilities: []Capability{CapTracing}, Status: "certified", SelfHosted: true,
			Description: "Distributed tracing for model call chains and agent graphs."},
		{ID: "loki", Name: "Loki", Provider: "Grafana Labs", Category: CategoryObservability,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapLogs}, Status: "certified", SelfHosted: true,
			Description: "Log aggregation for audit and prompt-log retrieval."},
		{ID: "tempo", Name: "Tempo", Provider: "Grafana Labs", Category: CategoryObservability,
			Protocols: []Protocol{ProtoREST, ProtoOTel}, Capabilities: []Capability{CapTracing}, Status: "certified", SelfHosted: true,
			Description: "Scalable tracing backend compatible with OTLP."},
		{ID: "datadog", Name: "Datadog", Provider: "Datadog", Category: CategoryObservability,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapMetrics, CapTracing, CapLogs, CapAlerting}, Status: "certified",
			Description: "SaaS observability for AI platform metrics and traces."},
		{ID: "new-relic", Name: "New Relic", Provider: "New Relic", Category: CategoryObservability,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapMetrics, CapTracing, CapLogs}, Status: "certified",
			Description: "Full-stack observability including AI monitoring."},

		// ---------------------------------------------------------------
		// 8. Security: SIEM / SOAR / CSPM / CWPP
		// ---------------------------------------------------------------
		{ID: "splunk", Name: "Splunk", Provider: "Splunk", Category: CategorySecurity,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapSIEM, CapThreatIntel}, Status: "certified",
			Description: "SIEM ingestion of AI audit events and anomaly detection queries."},
		{ID: "qradar", Name: "IBM QRadar", Provider: "IBM", Category: CategorySecurity,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapSIEM}, Status: "certified",
			Description: "SIEM correlation and offense management for AI threats."},
		{ID: "sentinel", Name: "Microsoft Sentinel", Provider: "Microsoft", Category: CategorySecurity,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapSIEM, CapThreatIntel}, Status: "certified",
			Description: "Cloud-native SIEM and SOAR for AI workload signals."},
		{ID: "crowdstrike", Name: "CrowdStrike", Provider: "CrowdStrike", Category: CategorySecurity,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapThreatIntel}, Status: "certified",
			Description: "Falcon platform for endpoint detection and threat intelligence."},
		{ID: "defender", Name: "Microsoft Defender", Provider: "Microsoft", Category: CategorySecurity,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapThreatIntel}, Status: "certified",
			Description: "Microsoft 365 Defender signal ingestion for AI abuse detection."},
		{ID: "cortex-xsoar", Name: "Palo Alto Cortex XSOAR", Provider: "Palo Alto Networks", Category: CategorySecurity,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapSIEM, CapOrchestration}, Status: "certified",
			Description: "SOAR playbook orchestration for AI incident response."},
		{ID: "wiz", Name: "Wiz", Provider: "Wiz", Category: CategorySecurity,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapDiscovery, CapThreatIntel}, Status: "certified",
			Description: "CSPM for AI workload posture and agent-to-cloud permissions."},
		{ID: "prisma-cloud", Name: "Prisma Cloud", Provider: "Palo Alto Networks", Category: CategorySecurity,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapDiscovery, CapPolicies}, Status: "certified",
			Description: "CNAPP/CSA for cloud and AI-application security posture."},

		// ---------------------------------------------------------------
		// 9. Secrets Management
		// ---------------------------------------------------------------
		{ID: "vault", Name: "HashiCorp Vault", Provider: "HashiCorp", Category: CategorySecrets,
			Protocols: []Protocol{ProtoREST, ProtoRESTAuthOAuth}, Capabilities: []Capability{CapSecrets}, Status: "certified", SelfHosted: true,
			Description: "Centralized secrets store with dynamic creds and key rotation."},
		{ID: "aws-sm", Name: "AWS Secrets Manager", Provider: "AWS", Category: CategorySecrets,
			Protocols: []Protocol{ProtoSDK, ProtoREST}, Capabilities: []Capability{CapSecrets}, Status: "certified",
			Description: "Managed secrets lifecycle and rotation on AWS."},
		{ID: "azure-kv", Name: "Azure Key Vault", Provider: "Microsoft", Category: CategorySecrets,
			Protocols: []Protocol{ProtoREST, ProtoSDK}, Capabilities: []Capability{CapSecrets}, Status: "certified",
			Description: "Azure-managed keys and secrets for AI services."},
		{ID: "gcp-sm", Name: "GCP Secret Manager", Provider: "Google", Category: CategorySecrets,
			Protocols: []Protocol{ProtoREST, ProtoSDK}, Capabilities: []Capability{CapSecrets}, Status: "certified",
			Description: "Google Cloud secrets with IAM-based access control."},

		// ---------------------------------------------------------------
		// 10. CI/CD & GitOps
		// ---------------------------------------------------------------
		{ID: "github-actions", Name: "GitHub Actions", Provider: "GitHub", Category: CategoryCICD,
			Protocols: []Protocol{ProtoREST, ProtoWebhook}, Capabilities: []Capability{CapCICD}, Status: "certified",
			Description: "CI pipelines with policy gates for model/agent deployments."},
		{ID: "gitlab-ci", Name: "GitLab CI", Provider: "GitLab", Category: CategoryCICD,
			Protocols: []Protocol{ProtoREST, ProtoWebhook}, Capabilities: []Capability{CapCICD}, Status: "certified",
			Description: "CI/CD with AI-GOS quality-gate integration."},
		{ID: "jenkins", Name: "Jenkins", Provider: "Jenkins", Category: CategoryCICD,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCICD}, Status: "certified", SelfHosted: true,
			Description: "Self-hosted CI with governance pipeline plugins."},
		{ID: "azure-devops", Name: "Azure DevOps", Provider: "Microsoft", Category: CategoryCICD,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCICD}, Status: "certified",
			Description: "Pipelines and Boards for AI governance workflow."},
		{ID: "argocd", Name: "Argo CD", Provider: "CNCF", Category: CategoryCICD,
			Protocols: []Protocol{ProtoREST, ProtoGRPC}, Capabilities: []Capability{CapCICD, CapRuntime}, Status: "certified", SelfHosted: true,
			Description: "GitOps continuous delivery for governed AI deployments."},

		// ---------------------------------------------------------------
		// 11. Containers, K8s & Service Mesh
		// ---------------------------------------------------------------
		{ID: "kubernetes", Name: "Kubernetes", Provider: "CNCF", Category: CategoryContainer,
			Protocols: []Protocol{ProtoREST, ProtoGRPC}, Capabilities: []Capability{CapRuntime, CapDiscovery}, Status: "certified", SelfHosted: true,
			Description: "Container orchestration for AI workloads; policy via OPA/Gatekeeper."},
		{ID: "docker", Name: "Docker", Provider: "Docker", Category: CategoryContainer,
			Protocols: []Protocol{ProtoREST, ProtoCLI}, Capabilities: []Capability{CapRuntime}, Status: "certified", SelfHosted: true,
			Description: "Container images with SBOM and provenance attestation."},
		{ID: "helm", Name: "Helm", Provider: "CNCF", Category: CategoryContainer,
			Protocols: []Protocol{ProtoCLI}, Capabilities: []Capability{CapRuntime}, Status: "certified", SelfHosted: true,
			Description: "Packaged AI service charts with policy-enforced values."},
		{ID: "istio", Name: "Istio", Provider: "CNCF", Category: CategoryContainer,
			Protocols: []Protocol{ProtoGRPC}, Capabilities: []Capability{CapServiceMesh, CapTracing}, Status: "certified", SelfHosted: true,
			Description: "Service mesh for mTLS, egress control, and telemetry of AI calls."},

		// ---------------------------------------------------------------
		// 12. Messaging & Event Streaming
		// ---------------------------------------------------------------
		{ID: "kafka", Name: "Apache Kafka", Provider: "Apache", Category: CategoryMessaging,
			Protocols: []Protocol{ProtoApacheKafka}, Capabilities: []Capability{CapMessaging}, Status: "certified", SelfHosted: true,
			Description: "Event streaming for audit events, model telemetry, and agent commands."},
		{ID: "rabbitmq", Name: "RabbitMQ", Provider: "RabbitMQ", Category: CategoryMessaging,
			Protocols: []Protocol{ProtoAMQP}, Capabilities: []Capability{CapMessaging}, Status: "certified", SelfHosted: true,
			Description: "AMQP broker for reliable governance event delivery."},
		{ID: "nats", Name: "NATS", Provider: "NATS", Category: CategoryMessaging,
			Protocols: []Protocol{ProtoNATS}, Capabilities: []Capability{CapMessaging}, Status: "certified", SelfHosted: true,
			Description: "Lightweight high-throughput messaging for internal service events."},

		// ---------------------------------------------------------------
		// 13. Workflow & Orchestration Engines
		// ---------------------------------------------------------------
		{ID: "temporal", Name: "Temporal", Provider: "Temporal", Category: CategoryWorkflowEngine,
			Protocols: []Protocol{ProtoGRPC, ProtoSDK}, Capabilities: []Capability{CapWorkflow, CapOrchestration}, Status: "certified", SelfHosted: true,
			Description: "Durable workflow execution with retries for governance approvals."},
		{ID: "camunda", Name: "Camunda", Provider: "Camunda", Category: CategoryWorkflowEngine,
			Protocols: []Protocol{ProtoREST, ProtoRESTAuthOAuth}, Capabilities: []Capability{CapWorkflow}, Status: "certified", SelfHosted: true,
			Description: "BPMN workflow engine for human-in-the-loop approval flows."},
		{ID: "n8n", Name: "n8n", Provider: "n8n", Category: CategoryWorkflowEngine,
			Protocols: []Protocol{ProtoREST, ProtoWebhook}, Capabilities: []Capability{CapWorkflow, CapOrchestration}, Status: "beta", SelfHosted: true,
			Description: "Fair-code automation for governance connectors and notifications."},

		// ---------------------------------------------------------------
		// 14. ITSM / Ticketing
		// ---------------------------------------------------------------
		{ID: "servicenow", Name: "ServiceNow", Provider: "ServiceNow", Category: CategoryTicketing,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapTicketing}, Status: "certified",
			Description: "ITSM/CMDB for AI asset registration and change management."},
		{ID: "jira", Name: "Atlassian Jira", Provider: "Atlassian", Category: CategoryTicketing,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapTicketing}, Status: "certified",
			Description: "Issue and project tracking for AI risk remediation tasks."},
		{ID: "freshservice", Name: "Freshservice", Provider: "Freshworks", Category: CategoryTicketing,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapTicketing}, Status: "certified",
			Description: "Service desk for AI compliance requests and incidents."},

		// ---------------------------------------------------------------
		// 15. Collaboration & Communication
		// ---------------------------------------------------------------
		{ID: "slack", Name: "Slack", Provider: "Slack", Category: CategoryCollaboration,
			Protocols: []Protocol{ProtoREST, ProtoWebhook}, Capabilities: []Capability{CapCollaboration, CapAlerting}, Status: "certified",
			Description: "Approval notifications, shadow-AI alerts, and Copilot delivery."},
		{ID: "teams", Name: "Microsoft Teams", Provider: "Microsoft", Category: CategoryCollaboration,
			Protocols: []Protocol{ProtoREST, ProtoGraphQL}, Capabilities: []Capability{CapCollaboration}, Status: "certified",
			Description: "Teams workflow notifications and governance approvals."},
		{ID: "google-workspace", Name: "Google Workspace", Provider: "Google", Category: CategoryCollaboration,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCollaboration}, Status: "certified",
			Description: "Calendar, Drive, and Chat integration for governance tasks."},

		// ---------------------------------------------------------------
		// 16. Source Code Management
		// ---------------------------------------------------------------
		{ID: "github", Name: "GitHub", Provider: "GitHub", Category: CategorySourceCode,
			Protocols: []Protocol{ProtoREST, ProtoWebhook}, Capabilities: []Capability{CapSourceCode, CapCICD}, Status: "certified",
			Description: "Repo discovery, SBOM scanning, and policy gates on PRs."},
		{ID: "gitlab", Name: "GitLab", Provider: "GitLab", Category: CategorySourceCode,
			Protocols: []Protocol{ProtoREST, ProtoWebhook}, Capabilities: []Capability{CapSourceCode, CapCICD}, Status: "certified",
			Description: "Self-hosted or SaaS repos with AI governance merge-request checks."},
		{ID: "bitbucket", Name: "Bitbucket", Provider: "Atlassian", Category: CategorySourceCode,
			Protocols: []Protocol{ProtoREST, ProtoWebhook}, Capabilities: []Capability{CapSourceCode}, Status: "certified",
			Description: "Bitbucket Cloud/Server repo discovery and code scan."},

		// ---------------------------------------------------------------
		// 17. Enterprise Business Systems (ERP / CRM / HCM)
		// ---------------------------------------------------------------
		{ID: "salesforce", Name: "Salesforce", Provider: "Salesforce", Category: CategoryEnterpriseBiz,
			Protocols: []Protocol{ProtoREST, ProtoGraphQL}, Capabilities: []Capability{CapDiscovery}, Status: "certified",
			Description: "CRM data lineage and AI-assistant governance for Einstein."},
		{ID: "sap", Name: "SAP", Provider: "SAP", Category: CategoryEnterpriseBiz,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapDiscovery}, Status: "beta",
			Description: "ERP integration for governed AI use cases over business data."},
		{ID: "oracle", Name: "Oracle", Provider: "Oracle", Category: CategoryEnterpriseBiz,
			Protocols: []Protocol{ProtoREST, ProtoSQL}, Capabilities: []Capability{CapDiscovery}, Status: "beta",
			Description: "Oracle Cloud ERP / DB integration for enterprise data governance."},
		{ID: "workday", Name: "Workday", Provider: "Workday", Category: CategoryEnterpriseBiz,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapDiscovery}, Status: "beta",
			Description: "HCM integration for AI-HR use-case governance."},

		// ---------------------------------------------------------------
		// 18. Compliance & Regulatory Frameworks
		// ---------------------------------------------------------------
		{ID: "iso-42001", Name: "ISO/IEC 42001", Provider: "ISO", Category: CategoryCompliance,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCompliance}, Status: "certified",
			Description: "AI management system standard: AI asset inventory, risk, lifecycle."},
		{ID: "iso-27001", Name: "ISO/IEC 27001", Provider: "ISO", Category: CategoryCompliance,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCompliance}, Status: "certified",
			Description: "Information security management; ISMS controls mapped to AI assets."},
		{ID: "nist-ai-rmf", Name: "NIST AI RMF", Provider: "NIST", Category: CategoryCompliance,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCompliance}, Status: "certified",
			Description: "AI Risk Management Framework (Govern, Map, Measure, Manage)."},
		{ID: "nist-csf", Name: "NIST CSF 2.0", Provider: "NIST", Category: CategoryCompliance,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCompliance}, Status: "certified",
			Description: "Cybersecurity framework govern/identify/protect/detect/respond/recover."},
		{ID: "soc2", Name: "SOC 2", Provider: "AICPA", Category: CategoryCompliance,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCompliance}, Status: "certified",
			Description: "Trust services criteria (security, availability, confidentiality, privacy)."},
		{ID: "gdpr", Name: "GDPR", Provider: "EU", Category: CategoryCompliance,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCompliance}, Status: "certified",
			Description: "EU data protection: data-subject rights, DPIA, records of processing."},
		{ID: "hipaa", Name: "HIPAA", Provider: "US HHS", Category: CategoryCompliance,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCompliance}, Status: "certified",
			Description: "Health data privacy/security for AI processing PHI."},
		{ID: "pci-dss", Name: "PCI DSS", Provider: "PCI SSC", Category: CategoryCompliance,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCompliance}, Status: "certified",
			Description: "Payment card data security requirements for AI-assisted transactions."},
		{ID: "eu-ai-act", Name: "EU AI Act", Provider: "European Commission", Category: CategoryCompliance,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCompliance}, Status: "certified",
			Description: "Risk-tiered obligations, transparency, GPAI systemic-risk duties."},
		{ID: "dpdp-act", Name: "India DPDP Act", Provider: "Government of India", Category: CategoryCompliance,
			Protocols: []Protocol{ProtoREST}, Capabilities: []Capability{CapCompliance}, Status: "beta",
			Description: "Digital Personal Data Protection Act: consent, notice, data-principal rights."},
	}
}
