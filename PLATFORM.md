# AI-GOS Platform Architecture

**The Enterprise AI Operating System**

**Version:** 2.0  
**Last Updated:** 2026-07-30  
**Status:** Platform Evolution — Modular · Extensible · Composable

---

## The Platform Vision

AI-GOS is the world's first **Enterprise AI Operating System**—a unified control plane that discovers, governs, secures, orchestrates, and optimizes every AI system across the enterprise. It transforms fragmented AI initiatives into a trusted, scalable, and measurable enterprise capability.

### Platform vs. Product

Unlike single-product AI governance tools, AI-GOS is designed as a **modular platform**:

| Dimension | Product | Platform (AI-GOS) |
|-----------|---------|-------------------|
| Architecture | Monolithic, tightly coupled | Microservices, domain-oriented |
| Extensibility | Vendor-defined features | Plugin SDK, marketplace, custom policies |
| Integration | Pre-built connectors | Open API, webhooks, event-driven |
| Data Model | Fixed schema | Extensible registry, custom attributes |
| Deployment | Single tenant | Multi-domain, multi-cloud, on-prem |
| Lifecycle | Versioned releases | Continuous capability delivery |

---

## The 7 Platform Domains

```
┌──────────────────────────────────────────────────────────────────────┐
│                     AI-GOS Platform Platform                         │
│                                                                      │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌──────────────┐  │
│  │   CORE     │  │ GOVERNANCE │  │  SECURITY  │  │ ORCHESTRATOR │  │
│  │            │  │            │  │            │  │              │  │
│  │ Discover   │  │ Lifecycle  │  │ Firewall   │  │ Agent Mesh   │  │
│  │ Inventory  │  │ Compliance │  │ PromptShld │  │ Workflows    │  │
│  │ Policy     │  │ Audit      │  │ DLP        │  │ Model Router │  │
│  │ IAM        │  │ Oversight  │  │ Threat Det │  │ Events       │  │
│  │ Runtime    │  │            │  │            │  │              │  │
│  └────────────┘  └────────────┘  └────────────┘  └──────────────┘  │
│                                                                      │
│  ┌────────────┐  ┌────────────┐  ┌──────────────────┐              │
│  │INTELLIGENCE│  │MARKETPLACE │  │     COPILOT      │              │
│  │            │  │            │  │                  │              │
│  │ Analytics  │  │Agent Catalg│  │ Conversational   │              │
│  │ Cost Opt   │  │Model Catalg│  │ Command Center   │              │
│  │ Perf Insgt │  │Prompts Lib │  │ Incident Response│              │
│  │ Quality    │  │Policies Tpl│  │ Knowledge Base   │              │
│  │ ROI Dash   │  │Integ Hub   │  │                  │              │
│  └────────────┘  └────────────┘  └──────────────────┘              │
└──────────────────────────────────────────────────────────────────────┘
```

---

## Domain 1: AI-GOS Core

The foundational layer providing discovery, inventory, policy enforcement, identity management, and runtime services.

### Capabilities

| Module | Description | Backend Service | Frontend Route | Status |
|--------|-------------|-----------------|----------------|--------|
| **Discovery Engine** | Auto-discover AI/ML assets across cloud, on-prem, SaaS | `discovery` (:8081) | `/discovery` | Existing |
| **Unified AI Inventory** | Central registry of all AI assets, models, agents, datasets | `inventory` (:8080) | `/inventory` | Existing |
| **AI Registry** | Versioned catalog with metadata, lineage, dependencies | `inventory` (:8080) | `/registry` | Existing |
| **Policy Engine** | OPA/Rego-based policy evaluation, compliance enforcement | `policy` (:8082) | `/policies` | Existing |
| **Identity & Access** | SSO, RBAC, API keys, service accounts, audit identities | `identity` (:8091) | `/identity` | **New** |
| **Runtime Services** | Model, agent, workflow, prompt, and data runtime engines | multiple (:8085-8090) | various | Existing |

### Service Dependencies

```
discovery → inventory → policy → agent-runtime → model-runtime
                ↓
          data-layer (PostgreSQL + Redis + ClickHouse)
```

### Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    AI-GOS Core Layer                          │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │Discovery │  │Inventory │  │ Registry │  │ Identity │    │
│  │ Auto-    │  │ Asset    │  │ Versioned│  │ SSO/RBAC │    │
│  │ discovery│  │ Catalog  │  │ Metadata │  │ API Keys │    │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘    │
│       │              │             │              │          │
│  ┌────┴──────────────┴─────────────┴──────────────┴────┐    │
│  │              Unified Data Layer                      │    │
│  │  [PostgreSQL] [Redis] [ClickHouse] [Object Store]   │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │  Policy  │  │   Agent  │  │   Model  │  │  Prompt  │    │
│  │  Engine  │  │  Runtime │  │  Runtime │  │  Runtime │    │
│  │ OPA/Rego │  │ Mesh/SDK │  │ Inference│  │ Mgmt/Eval│    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │
└──────────────────────────────────────────────────────────────┘
```

---

## Domain 2: AI-GOS Governance

Policy-driven governance for the full AI lifecycle, with risk management, compliance reporting, and human-in-the-loop oversight.

### Capabilities

| Module | Description | Backend Service | Frontend Route | Status |
|--------|-------------|-----------------|----------------|--------|
| **AI Lifecycle Management** | End-to-end lifecycle: design → dev → test → deploy → monitor → retire | `governance` layer | `/lifecycle` | **New** |
| **Risk & Compliance** | Automated compliance against ISO 42001, EU AI Act, NIST AI RMF, SOC 2 | `policy` (:8082) | `/compliance`, `/risks` | Existing |
| **Audit & Reporting** | Immutable audit trail, evidence collection, SIEM integration | `audit` (:8083) | `/audit` | Existing |
| **Human Oversight** | Human-in-the-loop approval workflows, override controls, escalation | `approval` layer | `/human-oversight` | **New** |

### Compliance Framework

```
┌──────────────────────────────────────────────────────────┐
│                  Compliance Packs                         │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐ │
│  │ISO 42001 │  │EU AI Act │  │NIST RMF  │  │ SOC 2  │ │
│  │ AI Mgmt  │  │ Risk Cat │  │ AI Risk  │  │Controls│ │
│  │ System   │  │ Compliance│ │ Framework│  │Mapping │ │
│  └──────────┘  └──────────┘  └──────────┘  └────────┘ │
│                                                          │
│  ┌──────────────────────────────────────────────────┐    │
│  │         Custom Compliance Packs (Extensible)       │   │
│  │  GDPR │ HIPAA │ CCPA │ SOX │ PCI │ FINRA │ ...   │   │
│  └──────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────┘
```

---

## Domain 3: AI-GOS Security

Defense-in-depth security for AI systems, from prompt injection prevention to data loss protection and runtime threat detection.

### Capabilities

| Module | Description | Backend Service | Frontend Route | Status |
|--------|-------------|-----------------|----------------|--------|
| **AI Firewall** | Inline content filtering, policy enforcement at inference gateway | `security` (:8084) | `/firewall` | **New** |
| **Prompt Shield** | Prompt injection detection, jailbreak prevention, toxic content filter | `security` (:8084) | `/prompt-shield` | **New** |
| **Data Loss Prevention** | PII/PCI/PHI redaction, output scanning, data classification | `security` (:8084) | `/dlp` | **New** |
| **Runtime Threat Detection** | Behavioral monitoring, anomaly detection, incident response | `security` (:8084) | `/security` | Existing |
| **Trust Center** | Security posture, certifications, vendor risk, transparency | `security` (:8084) | `/trust` | Existing |

### Security Pipeline

```
User Prompt → Prompt Shield → AI Firewall → Model → DLP Scanner → Response
                │                │                        │
                ▼                ▼                        ▼
         Injection Alert    Policy Violation          Data Leak
                │                │                        │
                └────────────────┼────────────────────────┘
                                 ▼
                     Security Dashboard
                    (Threats / Incidents)
```

---

## Domain 4: AI-GOS Orchestrator

Composable orchestration layer connecting agents, models, workflows, and events into automated pipelines.

### Capabilities

| Module | Description | Backend Service | Frontend Route | Status |
|--------|-------------|-----------------|----------------|--------|
| **Agent Mesh** | Multi-agent orchestration, agent-to-agent communication, tool use | `agent-runtime` (:8085) | `/agents` | Existing |
| **Workflow Designer** | Visual DAG workflow builder, triggers, branching, error handling | `workflow-runtime` (:8087) | `/workflows` | Existing |
| **Model Router** | Smart routing: cost-based, latency-based, capability-based, failover | `model-runtime` (:8086) | `/model-router` | **New** |
| **Task Automation** | Scheduled, event-driven, and condition-based task execution | `workflow-runtime` (:8087) | `/task-automation` | **New** |
| **Event Engine** | Event bus, pub/sub, webhook dispatcher, change data capture | `event-engine` (:8094) | `/events` | **New** |

### Orchestration Flow

```
Event Source → Event Engine → Trigger → Workflow → Agent Mesh → Model Router
    │              │             │           │          │            │
    ▼              ▼             ▼           ▼          ▼            ▼
  API Call    Pub/Sub      Condition    DAG Steps   Agent Task   Model Select
  Schedule    Webhook      Rule         Pipeline    Tool Exec    Cost/Latency
  CDC Event   Timer        Filter       Branching   Sub-agents   Fallback
```

---

## Domain 5: AI-GOS Intelligence

Analytics and insights layer providing observability, cost management, performance optimization, quality evaluation, and business ROI measurement.

### Capabilities

| Module | Description | Backend Service | Frontend Route | Status |
|--------|-------------|-----------------|----------------|--------|
| **AI Analytics** | Usage patterns, adoption trends, model performance, token analytics | `analytics` (:8092) | `/analytics` | **New** |
| **Cost Optimization** | Per-model/department/project cost tracking, budget alerts, right-sizing | `analytics` (:8092) | `/cost` | Existing |
| **Performance Insights** | Latency, throughput, error rates, SLA monitoring, bottleneck detection | `analytics` (:8092) | `/optimize` | Existing |
| **Quality Evaluation** | Output accuracy, hallucination scoring, bias detection, A/B evaluation | `analytics` (:8092) | `/quality` | **New** |
| **Business ROI Dashboards** | Value realization, cost-benefit analysis, executive summaries, trends | `analytics` (:8092) | `/roi` | **New** |
| **Observability** | Distributed tracing, metrics, logging, alerting (OTel-native) | `data-layer` (:8090) | `/observability` | Existing |

### Analytics Data Flow

```
Runtimes → OTel Collector → ClickHouse → Analytics Service → Dashboards
  │              │              │              │                 │
  │              │              │              │                 ▼
  │              │              │              │           Executive View
  │              │              │              │           Cost Reports
  │              │              │              │           Quality Scorecards
  │              │              │              │           ROI Calculations
  ▼              ▼              ▼              ▼
Agent    Traces +      Time-series     Aggregation
Model    Metrics +     + Event         + ML
Prompt   Logs          Storage         Insights
```

---

## Domain 6: AI-GOS Marketplace

Discoverable catalogs and reusable libraries accelerating AI adoption across the enterprise.

### Capabilities

| Module | Description | Backend Service | Frontend Route | Status |
|--------|-------------|-----------------|----------------|--------|
| **Agent Catalog** | Curated agents for search, analysis, coding, automation | `marketplace` (:8093) | `/agent-catalog` | **New** |
| **Model Catalog** | Internal/external model registry with benchmarks, cost, compliance | `marketplace` (:8093) | `/model-catalog` | **New** |
| **Prompt Library** | Reusable prompt templates with versioning, testing, and sharing | `prompt-runtime` (:8088) | `/prompts` | Existing |
| **Policy Templates** | Pre-built compliance policies, custom policy builder | `policy` (:8082) | `/policies` | Existing |
| **Integration Hub** | 18+ enterprise connectors (SaaS, cloud, on-prem, databases) | `connector-hub` (:8089) | `/marketplace` | Existing |

### Marketplace Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   AI-GOS Marketplace                      │
│                                                          │
│  ┌────────────┐  ┌────────────┐  ┌────────────────────┐ │
│  │Agent Catalog│  │Model Catalog│  │  Integration Hub  │ │
│  │ 30+ Agents  │  │ 50+ Models  │  │  18+ Connectors  │ │
│  ├────────────┤  ├────────────┤  ├────────────────────┤ │
│  │ Search     │  │ Benchmarks │  │ SaaS │ Cloud │ DB  │ │
│  │ Versioning │  │ Compliance │  │ On-Prem │ Custom  │ │
│  │ Deployment │  │ Cost Cards │  │ Auth │ Rate Limit  │ │
│  └────────────┘  └────────────┘  └────────────────────┘ │
│                                                          │
│  ┌────────────┐  ┌────────────┐                         │
│  │Prompt Lib  │  │Policy Tpl  │                         │
│  │ 50+ Temps  │  │ 20+ Packs  │                         │
│  ├────────────┤  ├────────────┤                         │
│  │ Versioning │  │ Compliance │                         │
│  │ A/B Test   │  │ Custom Gen │                         │
│  │ Sharing    │  │ Auto-Apply │                         │
│  └────────────┘  └────────────┘                         │
└─────────────────────────────────────────────────────────┘
```

---

## Domain 7: AI-GOS Copilot

Conversational AI assistant providing natural language access to the entire platform.

### Capabilities

| Module | Description | Backend Service | Frontend Route | Status |
|--------|-------------|-----------------|----------------|--------|
| **Command Center** | Natural language control of all platform functions | TBD | `/copilot` | Existing UI |
| **Incident Response** | Automated incident triage, investigation, remediation | TBD | `copilot` module | **New** |
| **Knowledge Base** | RAG-powered access to docs, runbooks, policies, history | TBD | `copilot` module | **New** |

---

## Platform Extension Points

### 1. Plugin SDK

Third-party developers extend AI-GOS via:

- **Custom Policies**: OPA/Rego rule packs for compliance frameworks
- **Custom Connectors**: Go/TypeScript SDK for new data sources
- **Custom Guardrails**: Prompt/response validation plugins
- **Custom Dashboards**: Embeddable React components via iframe/WebComponent

### 2. Event-Driven Integration

```
External System → Webhook → Event Engine → Action → Callback
                                        │
                                        ▼
                                 Audit Trail
```

### 3. API-First Design

| API Type | Protocol | Scope |
|----------|----------|-------|
| REST | HTTP/JSON | External integrations, UI |
| gRPC | Protobuf | Service-to-service |
| GraphQL | Over HTTP | Complex queries, dashboards |
| Webhook | HTTP POST | Event notifications |
| SSE | Server-Sent Events | Real-time streaming |

### 4. Data Extensibility

- Custom asset attributes and classifications
- Custom compliance frameworks
- Custom evaluation metrics
- Custom dashboard widgets

---

## Platform Map: Service ↔ Domain Mapping

```
┌──────────────────────────────────────────────────────────────────────────┐
│                        AI-GOS Platform — Service Map                       │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  PORT │ SERVICE            │ DOMAIN          │ PROTO │ DB       │ STATUS │
│  ─────┼────────────────────┼─────────────────┼───────┼──────────┼────────┤
│  8080 │ inventory          │ Core            │ gRPC  │ Postgres │  EXIST │
│  8081 │ discovery          │ Core            │ gRPC  │ Memory   │  EXIST │
│  8082 │ policy             │ Core+Governance │ gRPC  │ Memory   │  EXIST │
│  8083 │ audit              │ Governance      │ gRPC  │ Postgres │  EXIST │
│  8084 │ security-runtime   │ Security        │ gRPC  │ Memory   │  EXIST │
│  8085 │ agent-runtime      │ Orchestrator    │ gRPC  │ Memory   │  EXIST │
│  8086 │ model-runtime      │ Orchestrator    │ gRPC  │ Memory   │  EXIST │
│  8087 │ workflow-runtime   │ Orchestrator    │ gRPC  │ Memory   │  EXIST │
│  8088 │ prompt-runtime     │ Orchestrator+Mkt│ gRPC  │ Memory   │  EXIST │
│  8089 │ connector-hub      │ Marketplace     │ gRPC  │ Memory   │  EXIST │
│  8090 │ data-layer         │ Core            │ REST  │ Postgres │  EXIST │
│  8091 │ identity           │ Core            │ gRPC  │ Postgres │  NEW   │
│  8092 │ analytics          │ Intelligence    │ gRPC  │ ClickHse │  NEW   │
│  8093 │ marketplace        │ Marketplace     │ gRPC  │ Postgres │  NEW   │
│  8094 │ event-engine       │ Orchestrator    │ gRPC  │ Redis    │  NEW   │
│  8095 │ copilot            │ Copilot         │ gRPC  │ Postgres │  NEW   │
│       │                    │                 │       │          │        │
│  TOTAL: 16 services across 7 domains (11 existing + 5 new)              │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## Page Map

```
┌──────────────────────────────────────────────────────────────────────┐
│                  AI-GOS Platform — 35 Page Routes                      │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  DOMAIN          │ PAGE               │ ROUTE                │ STATUS │
│  ────────────────┼────────────────────┼──────────────────────┼────────┤
│  Core            │ Dashboard          │ /dashboard           │ EXIST  │
│  Core            │ Discovery          │ /discovery           │ EXIST  │
│  Core            │ Inventory          │ /inventory           │ EXIST  │
│  Core            │ Registry           │ /registry            │ EXIST  │
│  Core            │ Policy Engine      │ /policies            │ EXIST  │
│  Core            │ Identity & Access  │ /identity            │ EXIST  │
│  Core            │ Landing            │ /                    │ EXIST  │
│  Governance      │ AI Governance      │ /governance          │ EXIST  │
│  Governance      │ AI Lifecycle       │ /lifecycle           │  NEW   │
│  Governance      │ Compliance         │ /compliance          │ EXIST  │
│  Governance      │ Risks              │ /risks               │ EXIST  │
│  Governance      │ Audit Center       │ /audit               │ EXIST  │
│  Governance      │ Human Oversight    │ /human-oversight     │  NEW   │
│  Security        │ Security Center    │ /security            │ EXIST  │
│  Security        │ AI Firewall        │ /firewall            │  NEW   │
│  Security        │ Prompt Shield      │ /prompt-shield       │  NEW   │
│  Security        │ Data Loss Prev.    │ /dlp                 │  NEW   │
│  Security        │ Trust Center       │ /trust               │ EXIST  │
│  Orchestrator    │ Agents             │ /agents              │ EXIST  │
│  Orchestrator    │ Workflow Engine    │ /workflows           │ EXIST  │
│  Orchestrator    │ Model Router       │ /model-router        │  NEW   │
│  Orchestrator    │ Task Automation    │ /task-automation     │  NEW   │
│  Orchestrator    │ Event Engine       │ /events              │  NEW   │
│  Intelligence    │ AI Analytics       │ /analytics           │  NEW   │
│  Intelligence    │ Cost Management    │ /cost                │ EXIST  │
│  Intelligence    │ Performance        │ /optimize            │ EXIST  │
│  Intelligence    │ Quality Evaluation │ /quality             │  NEW   │
│  Intelligence    │ ROI Dashboard      │ /roi                 │  NEW   │
│  Intelligence    │ Observability      │ /observability       │ EXIST  │
│  Marketplace     │ Marketplace        │ /marketplace         │ EXIST  │
│  Marketplace     │ Model Catalog      │ /model-catalog       │  NEW   │
│  Marketplace     │ Agent Catalog      │ /agent-catalog       │  NEW   │
│  Marketplace     │ Prompt Library     │ /prompts             │ EXIST  │
│  Copilot         │ AI Copilot         │ /copilot             │ EXIST  │
│                  │                    │                      │        │
│  TOTAL: 35 pages (22 existing + 13 new)                               │
└──────────────────────────────────────────────────────────────────────┘
```

---

## Platform SDK (`pkg/domain`)

Shared domain types enabling consistent cross-service communication:

| Package | Types | Used By |
|---------|-------|---------|
| `domain/assets` | `Asset`, `AssetType`, `AssetStatus` | inventory, discovery, analytics |
| `domain/policies` | `Policy`, `ComplianceFramework`, `Evaluation` | policy, audit, governance |
| `domain/security` | `Threat`, `Severity`, `PromptCheck` | security, firewall, prompt-shield |
| `domain/orchestration` | `Workflow`, `Agent`, `ModelRoute`, `Event` | workflow, agent, model, events |
| `domain/analytics` | `Metric`, `CostReport`, `QualityScore` | analytics, cost, quality |
| `domain/marketplace` | `CatalogItem`, `Connector`, `Template` | marketplace, connector-hub |
| `domain/identity` | `User`, `Role`, `Permission`, `APIKey` | identity, all services |

---

## Multi-Tenancy Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                      AI-GOS Control Plane                         │
│                                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────────────┐  │
│  │ Tenant A │  │ Tenant B │  │ Tenant C │  │   Plugin SDK   │  │
│  │ (Corp)   │  │ (BU)     │  │ (Dev)    │  │   Extensions   │  │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └───────┬────────┘  │
│       │              │             │                │           │
│       └──────────────┼─────────────┼────────────────┘           │
│                      ▼             ▼                            │
│         ┌─────────────────────────────────────┐                 │
│         │        Isolation Layer               │                 │
│         │  Namespace │ RBAC │ Data Partition   │                 │
│         └─────────────────────────────────────┘                 │
│                      │                                           │
│         ┌────────────┴────────────┐                              │
│         │   Shared Data Plane     │                              │
│         │  PG │ Redis │ ClickHse  │                              │
│         └─────────────────────────┘                              │
└──────────────────────────────────────────────────────────────────┘
```

---

## Deployment Topologies

### All-in-One (Development)

```
Single Node: All 16 services + databases
Docker Compose: 23 containers
```

### Standard (Production)

```
3-node K8s cluster
- Control Plane: identity, policy, audit
- Data Plane: inventory, discovery, analytics, marketplace
- Runtime Plane: agent, model, workflow, prompt, connector, events
- Databases: RDS, ElastiCache, ClickHouse (managed)
```

### Edge (On-Premise)

```
Lightweight deployment
- Core services only: inventory, policy, security
- Local SQLite (instead of PG)
- Air-gapped operation
```

### Global (Multi-Region)

```
Per-region deployment
- Regional data planes (Read)
- Central control plane (Write)
- Global ClickHouse replication
```

---

## Platform Evolution Roadmap

| Phase | Focus | Services | Pages | Timeline |
|-------|-------|----------|-------|----------|
| Phase 1 | Foundation | 11 existing | 22 existing | Complete |
| Phase 2 | Platform Expansion | +4 (identity, analytics, marketplace, events) | +13 new | **Current** |
| Phase 3 | Plugin SDK + Marketplace | SDK, publishing, discovery | Developer Portal | Q3 2026 |
| Phase 4 | Multi-Cloud + Edge | GCP/Azure/On-prem agents | Topology Manager | Q4 2026 |
| Phase 5 | AI-Native Copilot | RAG, recommendations, automation | Copilot Deep | Q1 2027 |

---

## Platform Principles

1. **Domain Ownership**: Each domain owns its data, logic, and API surface
2. **API as Product**: Every capability is accessible via well-defined APIs
3. **Extensibility by Default**: Plugins, webhooks, custom policies, custom connectors
4. **Observability Everywhere**: All services emit traces, metrics, logs
5. **Security at Every Layer**: AuthN/AuthZ, encryption, audit at every boundary
6. **Evolution, Not Revolution**: Backward-compatible APIs, graceful deprecation
7. **Kubernetes-Native**: Designed for K8s from day one (HPA, PDB, network policies)
8. **Cost Transparency**: Every operation is metered and attributable

---

*2026 AI-GOS. Enterprise AI Operating System.*
*Platform Architecture v2.0*
