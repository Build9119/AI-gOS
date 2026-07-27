-- AI-GOS Enterprise Data Layer Schema

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================================================
-- Knowledge Base
-- =============================================================================
CREATE TABLE IF NOT EXISTS knowledge_base (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title             VARCHAR(500) NOT NULL,
  content_type      VARCHAR(100) NOT NULL,
  content           TEXT NOT NULL DEFAULT '',
  source            VARCHAR(255) NOT NULL DEFAULT '',
  department        VARCHAR(100) NOT NULL DEFAULT '',
  tags              TEXT[] DEFAULT '{}',
  vector_embedding_id VARCHAR(255) DEFAULT '',
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_kb_content_type ON knowledge_base(content_type);
CREATE INDEX idx_kb_department  ON knowledge_base(department);
CREATE INDEX idx_kb_source      ON knowledge_base(source);
CREATE INDEX idx_kb_tags        ON knowledge_base USING GIN(tags);
CREATE INDEX idx_kb_created     ON knowledge_base(created_at);

-- =============================================================================
-- Policies
-- =============================================================================
CREATE TABLE IF NOT EXISTS policies (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name              VARCHAR(255) NOT NULL,
  description       TEXT DEFAULT '',
  framework         VARCHAR(100) NOT NULL,
  status            VARCHAR(50) NOT NULL DEFAULT 'active',
  severity          VARCHAR(50) NOT NULL DEFAULT 'medium',
  rego_policy       TEXT DEFAULT '',
  scope             VARCHAR(255) DEFAULT '',
  triggers          TEXT[] DEFAULT '{}',
  actions           TEXT[] DEFAULT '{}',
  approval_path     TEXT[] DEFAULT '{}',
  version           VARCHAR(50) DEFAULT '1.0.0',
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_policies_framework ON policies(framework);
CREATE INDEX idx_policies_status    ON policies(status);
CREATE INDEX idx_policies_severity  ON policies(severity);
CREATE INDEX idx_policies_scope     ON policies(scope);

-- =============================================================================
-- Telemetry
-- =============================================================================
CREATE TABLE IF NOT EXISTS telemetry (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  asset_id          UUID NOT NULL,
  model_id          UUID,
  prompt_tokens     BIGINT DEFAULT 0,
  completion_tokens BIGINT DEFAULT 0,
  total_tokens      BIGINT DEFAULT 0,
  latency_ms        DOUBLE PRECISION DEFAULT 0,
  cost              DOUBLE PRECISION DEFAULT 0,
  hallucination_score DOUBLE PRECISION DEFAULT 0,
  accuracy_score    DOUBLE PRECISION DEFAULT 0,
  user_id           VARCHAR(255) DEFAULT '',
  session_id        VARCHAR(255) DEFAULT '',
  status_code       INT DEFAULT 0,
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_telemetry_asset_id  ON telemetry(asset_id);
CREATE INDEX idx_telemetry_model_id  ON telemetry(model_id);
CREATE INDEX idx_telemetry_user_id   ON telemetry(user_id);
CREATE INDEX idx_telemetry_session   ON telemetry(session_id);
CREATE INDEX idx_telemetry_created   ON telemetry(created_at);
CREATE INDEX idx_telemetry_status    ON telemetry(status_code);

-- =============================================================================
-- Models
-- =============================================================================
CREATE TABLE IF NOT EXISTS models (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name              VARCHAR(255) NOT NULL,
  provider          VARCHAR(100) NOT NULL,
  version           VARCHAR(50) DEFAULT '1.0.0',
  type              VARCHAR(100) NOT NULL,
  status            VARCHAR(50) NOT NULL DEFAULT 'active',
  context_window    INT DEFAULT 0,
  max_tokens        INT DEFAULT 0,
  latency_p50_ms    DOUBLE PRECISION DEFAULT 0,
  cost_per_1k_tokens DOUBLE PRECISION DEFAULT 0,
  capabilities      TEXT[] DEFAULT '{}',
  metadata          JSONB DEFAULT '{}',
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_models_provider   ON models(provider);
CREATE INDEX idx_models_type       ON models(type);
CREATE INDEX idx_models_status     ON models(status);
CREATE INDEX idx_models_name       ON models(name);

-- =============================================================================
-- Agents
-- =============================================================================
CREATE TABLE IF NOT EXISTS agents (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name              VARCHAR(255) NOT NULL,
  description       TEXT DEFAULT '',
  type              VARCHAR(100) NOT NULL,
  model_id          UUID,
  status            VARCHAR(50) NOT NULL DEFAULT 'active',
  memory_type       VARCHAR(100) DEFAULT 'vector',
  tools             TEXT[] DEFAULT '{}',
  max_iterations    INT DEFAULT 10,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_agents_type      ON agents(type);
CREATE INDEX idx_agents_status    ON agents(status);
CREATE INDEX idx_agents_model_id  ON agents(model_id);

-- =============================================================================
-- Prompts
-- =============================================================================
CREATE TABLE IF NOT EXISTS prompts (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name              VARCHAR(255) NOT NULL,
  content           TEXT NOT NULL DEFAULT '',
  version           VARCHAR(50) DEFAULT '1.0.0',
  category          VARCHAR(100) DEFAULT '',
  status            VARCHAR(50) NOT NULL DEFAULT 'active',
  variables         TEXT[] DEFAULT '{}',
  guardrails        TEXT[] DEFAULT '{}',
  usage_count       BIGINT DEFAULT 0,
  created_by        VARCHAR(255) DEFAULT '',
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_prompts_category  ON prompts(category);
CREATE INDEX idx_prompts_status    ON prompts(status);
CREATE INDEX idx_prompts_name      ON prompts(name);
CREATE INDEX idx_prompts_created_by ON prompts(created_by);

-- =============================================================================
-- Vector Databases
-- =============================================================================
CREATE TABLE IF NOT EXISTS vector_databases (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name              VARCHAR(255) NOT NULL,
  provider          VARCHAR(100) NOT NULL,
  endpoint          VARCHAR(500) DEFAULT '',
  dimension         INT DEFAULT 0,
  metric            VARCHAR(50) DEFAULT 'cosine',
  status            VARCHAR(50) NOT NULL DEFAULT 'active',
  collection_count  INT DEFAULT 0,
  total_vectors     BIGINT DEFAULT 0,
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_vdb_provider  ON vector_databases(provider);
CREATE INDEX idx_vdb_status    ON vector_databases(status);
CREATE INDEX idx_vdb_metric    ON vector_databases(metric);

-- =============================================================================
-- Knowledge Graph
-- =============================================================================
CREATE TABLE IF NOT EXISTS knowledge_graph (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  source_id         UUID NOT NULL,
  target_id         UUID NOT NULL,
  relationship      VARCHAR(255) NOT NULL,
  weight            DOUBLE PRECISION DEFAULT 1.0,
  metadata          JSONB DEFAULT '{}',
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_kg_source   ON knowledge_graph(source_id);
CREATE INDEX idx_kg_target   ON knowledge_graph(target_id);
CREATE INDEX idx_kg_rel      ON knowledge_graph(relationship);
CREATE INDEX idx_kg_weight   ON knowledge_graph(weight);

-- Enable row-level security
ALTER TABLE knowledge_base       ENABLE ROW LEVEL SECURITY;
ALTER TABLE policies             ENABLE ROW LEVEL SECURITY;
ALTER TABLE telemetry            ENABLE ROW LEVEL SECURITY;
ALTER TABLE models               ENABLE ROW LEVEL SECURITY;
ALTER TABLE agents               ENABLE ROW LEVEL SECURITY;
ALTER TABLE prompts              ENABLE ROW LEVEL SECURITY;
ALTER TABLE vector_databases     ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_graph      ENABLE ROW LEVEL SECURITY;