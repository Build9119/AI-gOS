# AI-GOS Enterprise Integration Matrix

AI-GOS is an **integration-centric AI governance platform**. The core platform is
built in-house (inventory, governance, policy, risk, audit, dashboards); every
third-party system — LLM providers, clouds, IdPs, frameworks, vector stores,
observability, security, secrets, CI/CD, messaging, workflow, ITSM,
collaboration, source control, enterprise systems, and compliance frameworks —
is a **pluggable integration**, never a hard dependency.

The full catalog lives in `pkg/integrations/` (`catalog.go`) and is served by:

- `connector-hub` — `GET /api/v1/integrations` (+ `/certified`, `/summary`, `/{category}`)
- `marketplace` — `GET /api/v1/marketplace/integration-catalog`
- `identity` — `GET /api/v1/identity/id-providers`

Current catalog: **94 integrations across 18 ecosystem categories** (86 certified,
remainder beta/planned).

---

## 1. Model Providers (9)

Vendor-neutral adapter contract in `pkg/integrations/providers.go`. Governed
via the model-runtime; prompts are governed via prompt-runtime.

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| OpenAI | OpenAI | REST, REST+OAuth2 | inference, embeddings, function_calling | certified |
| Anthropic Claude | Anthropic | REST | inference, function_calling | certified |
| Google Gemini | Google | REST | inference, embeddings, function_calling | certified |
| Meta Llama | Meta | REST | inference | certified |
| Mistral AI | Mistral | REST | inference, function_calling | certified |
| Cohere | Cohere | REST | inference, embeddings | certified |
| xAI Grok | xAI | REST | inference | beta |
| Ollama | Ollama | Ollama Native | inference, embeddings (self-hosted) | certified |
| vLLM | vLLM | OpenAI-compatible | inference, function_calling (self-hosted) | certified |

## 2. Cloud Providers (3)

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| AWS | Amazon | REST, SDK | discovery, policy_engine | certified |
| Microsoft Azure | Microsoft | REST, SDK | discovery, policy_engine | certified |
| Google Cloud | Google | REST, SDK | discovery, policy_engine | certified |

## 3. Identity Providers (5)

SSO via OIDC + SAML 2.0, provisioning via SCIM. Abstraction in
`pkg/integrations/identity.go`; consumed by the identity service.

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| Okta | Okta | OIDC, SAML 2.0, SCIM | sso, scim, policy_engine | certified |
| Ping Identity | Ping | OIDC, SAML 2.0, SCIM | sso, scim | certified |
| Keycloak | Keycloak | OIDC, SAML 2.0, SCIM | sso, scim (self-hosted) | certified |
| Microsoft Entra ID | Microsoft | OIDC, SAML 2.0, SCIM | sso, scim | certified |
| Google Workspace | Google | OIDC, SCIM | sso, scim | certified |

## 4. AI Frameworks & Agent Orchestration (8)

Instrumented by agent-runtime for full audit + governance of agent graphs.

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| LangChain | LangChain | SDK | agent_framework, orchestration | certified |
| LangGraph | LangChain | SDK | agent_framework, workflow | certified |
| CrewAI | CrewAI | SDK | agent_framework | certified |
| AutoGen | Microsoft | SDK | agent_framework | certified |
| Semantic Kernel | Microsoft | SDK | agent_framework, orchestration | certified |
| Haystack | deepset | SDK | agent_framework | beta |
| LlamaIndex | LlamaIndex | SDK | vector_search, agent_framework | certified |
| DSPy | Stanford NLP | SDK | agent_framework | beta |

## 5. Vector Databases (5)

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| Pinecone | Pinecone | REST, SDK | vector_search | certified |
| Weaviate | Weaviate | REST, GraphQL | vector_search (self-hosted) | certified |
| Milvus | Zilliz | gRPC, SDK | vector_search (self-hosted) | certified |
| Qdrant | Qdrant | REST, gRPC | vector_search (self-hosted) | certified |
| Chroma | Chroma | REST, SDK | vector_search (self-hosted) | certified |

## 6. Databases & Data Stores (4 + 2 data-warehouse)

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| PostgreSQL | PostgreSQL | SQL | data_warehouse, vector_search (pgvector, self-hosted) | certified |
| Redis | Redis | REST, SDK | vector_search, messaging (self-hosted) | certified |
| MongoDB | MongoDB | REST, SQL | data_warehouse, vector_search (self-hosted) | certified |
| Elasticsearch | Elastic | REST | vector_search, logs (self-hosted) | certified |
| Snowflake * | Snowflake | SQL, REST | data_warehouse | certified |
| Databricks * | Databricks | REST, SQL | data_warehouse | certified |

\* Categorized under Enterprise Business Systems in the registry.

## 7. Observability (8)

Backends enumerated in `pkg/integrations/backends.go`. The platform emits
OTel-native telemetry that can be delivered to any backend.

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| Prometheus | Prometheus | REST | metrics (self-hosted) | certified |
| Grafana | Grafana | REST, REST+OAuth2 | metrics, alerting (self-hosted) | certified |
| OpenTelemetry | CNCF | OTel | metrics, tracing, logs (self-hosted) | certified |
| Jaeger | CNCF | OTel, REST | tracing (self-hosted) | certified |
| Loki | Grafana Labs | REST | logs (self-hosted) | certified |
| Tempo | Grafana Labs | REST, OTel | tracing (self-hosted) | certified |
| Datadog | Datadog | REST | metrics, tracing, logs, alerting | certified |
| New Relic | New Relic | REST | metrics, tracing, logs | certified |

## 8. Security: SIEM / SOAR / CSPM (8)

Security-runtime pushes audit + threat signals to enterprise SIEM/SOAR and
ingests posture findings from CSPM.

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| Splunk | Splunk | REST | siem, threat_intelligence | certified |
| IBM QRadar | IBM | REST | siem | certified |
| Microsoft Sentinel | Microsoft | REST | siem, threat_intelligence | certified |
| CrowdStrike | CrowdStrike | REST | threat_intelligence | certified |
| Microsoft Defender | Microsoft | REST | threat_intelligence | certified |
| Cortex XSOAR | Palo Alto | REST | siem, orchestration | certified |
| Wiz | Wiz | REST | discovery, threat_intelligence | certified |
| Prisma Cloud | Palo Alto | REST | discovery, policy_engine | certified |

## 9. Secrets Management (4)

Abstraction in `pkg/integrations/secrets.go`. AI-GOS never stores LLM/cloud
credentials itself; they are resolved through the configured SecretsManager.

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| HashiCorp Vault | HashiCorp | REST, REST+OAuth2 | secrets_management (self-hosted) | certified |
| AWS Secrets Manager | AWS | SDK, REST | secrets_management | certified |
| Azure Key Vault | Microsoft | REST, SDK | secrets_management | certified |
| GCP Secret Manager | Google | REST, SDK | secrets_management | certified |

## 10. CI/CD & GitOps (5)

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| GitHub Actions | GitHub | REST, Webhook | cicd | certified |
| GitLab CI | GitLab | REST, Webhook | cicd | certified |
| Jenkins | Jenkins | REST | cicd (self-hosted) | certified |
| Azure DevOps | Microsoft | REST | cicd | certified |
| Argo CD | CNCF | REST, gRPC | cicd, container_runtime (self-hosted) | certified |

## 11. Containers, Kubernetes & Service Mesh (4)

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| Kubernetes | CNCF | REST, gRPC | container_runtime, discovery (self-hosted) | certified |
| Docker | Docker | REST, CLI | container_runtime (self-hosted) | certified |
| Helm | CNCF | CLI | container_runtime (self-hosted) | certified |
| Istio | CNCF | gRPC | service_mesh, tracing (self-hosted) | certified |

## 12. Messaging & Event Streaming (3)

Event-engine can fan out to any broker; `pkg/integrations/backends.go`.

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| Apache Kafka | Apache | Kafka | messaging (self-hosted) | certified |
| RabbitMQ | RabbitMQ | AMQP | messaging (self-hosted) | certified |
| NATS | NATS | NATS | messaging (self-hosted) | certified |

## 13. Workflow & Orchestration Engines (3)

Human-in-the-loop approvals delegate to enterprise workflow engines.

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| Temporal | Temporal | gRPC, SDK | workflow, orchestration (self-hosted) | certified |
| Camunda | Camunda | REST, REST+OAuth2 | workflow, BPMN (self-hosted) | certified |
| n8n | n8n | REST, Webhook | workflow, orchestration (self-hosted) | beta |

## 14. ITSM / Ticketing (3)

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| ServiceNow | ServiceNow | REST | ticketing | certified |
| Jira | Atlassian | REST | ticketing | certified |
| Freshservice | Freshworks | REST | ticketing | certified |

## 15. Collaboration & Communication (3)

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| Slack | Slack | REST, Webhook | collaboration, alerting | certified |
| Microsoft Teams | Microsoft | REST, GraphQL | collaboration | certified |
| Google Workspace | Google | REST | collaboration | certified |

## 16. Source Code Management (3)

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| GitHub | GitHub | REST, Webhook | source_code, cicd | certified |
| GitLab | GitLab | REST, Webhook | source_code, cicd | certified |
| Bitbucket | Atlassian | REST, Webhook | source_code | certified |

## 17. Enterprise Business Systems (6)

| Integration | Provider | Protocol | Capabilities | Status |
|---|---|---|---|---|
| Salesforce | Salesforce | REST, GraphQL | discovery | certified |
| SAP | SAP | REST | discovery | beta |
| Oracle | Oracle | REST, SQL | discovery | beta |
| Workday | Workday | REST | discovery | beta |
| Snowflake | Snowflake | SQL, REST | data_warehouse | certified |
| Databricks | Databricks | REST, SQL | data_warehouse | certified |

## 18. Compliance & Regulatory Frameworks (10)

Implemented as OPA Rego policy packs in `services/policy/policies/` and mapped
to inventory + risk signals.

| Framework | Body | Capabilities | Status | Policy Pack |
|---|---|---|---|---|
| ISO/IEC 42001 | ISO | compliance | certified | `iso_42001` |
| ISO/IEC 27001 | ISO | compliance | certified | `iso_27001` |
| NIST AI RMF | NIST | compliance | certified | `nist_ai_rmf` |
| NIST CSF 2.0 | NIST | compliance | certified | `nist_csf` |
| SOC 2 | AICPA | compliance | certified | `soc2` |
| GDPR | EU | compliance | certified | `gdpr` |
| HIPAA | US HHS | compliance | certified | `hipaa` |
| PCI DSS | PCI SSC | compliance | certified | `pci_dss` |
| EU AI Act | European Commission | compliance | certified | `eu_ai_act` |
| India DPDP Act | Government of India | compliance | beta | `dpdp_act` |

---

## Architecture

```mermaid
graph TD
    A["AI-GOS Core (in-house engines)"]
    B["Inventory"]
    C["Governance / Policy"]
    D["Risk"]
    E["Audit Trail"]
    F["Dashboards"]
    G["Agent / Prompt Governance"]
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    A --> G
    A --> H["connector-hub (integration registry)"]
    H --> I["pkg/integrations (adapter layer)"]
    I --> J["Model Providers"]
    I --> K["Cloud / IdP / Secrets"]
    I --> L["Security / Observability"]
    I --> M["CI/CD / SCM / Messaging"]
    I --> N["Enterprise Systems / Compliance"]
```

## Extension Model

1. **Registry** — every ecosystem component is a declarative `Integration`
   entry in `pkg/integrations/catalog.go` (category, protocol, capability,
   status, self-hosted flag).
2. **Adapters** — vendor-neutral interfaces in `pkg/integrations/`:
   `SecretsManager`, `ModelProvider`, `IdentityProvider`, `ObservabilityBackend`,
   `MessageBroker`, `WorkflowEngine`.
3. **Consumers** — `connector-hub` (discovery/scan), `identity` (SSO/SCIM),
   `model-runtime` (inference governance), `security-runtime` (threat feed),
   `event-engine` (broker fan-out), `policy` (compliance packs).
4. **No hard dependencies** — a missing or disconnected integration degrades
   gracefully; the platform's own engines remain fully functional standalone.
