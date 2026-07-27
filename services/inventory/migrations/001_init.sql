-- AI-GOS Inventory Service Schema

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- AI Assets table
CREATE TABLE IF NOT EXISTS ai_assets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  type VARCHAR(100) NOT NULL,
  description TEXT DEFAULT '',
  owner VARCHAR(255) NOT NULL,
  department VARCHAR(100) NOT NULL,
  risk_score DOUBLE PRECISION DEFAULT 0,
  trust_score DOUBLE PRECISION DEFAULT 0,
  compliance_score DOUBLE PRECISION DEFAULT 0,
  status VARCHAR(50) NOT NULL DEFAULT 'active',
  version VARCHAR(50) DEFAULT '1.0.0',
  model_type VARCHAR(100) DEFAULT '',
  monthly_cost DOUBLE PRECISION DEFAULT 0,
  tokens_used BIGINT DEFAULT 0,
  requests_count BIGINT DEFAULT 0,
  last_active TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB DEFAULT '{}'
);

-- AI Agents table
CREATE TABLE IF NOT EXISTS ai_agents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT DEFAULT '',
  tools TEXT[] DEFAULT '{}',
  memory_type VARCHAR(100) DEFAULT 'vector',
  apis TEXT[] DEFAULT '{}',
  workflows TEXT[] DEFAULT '{}',
  status VARCHAR(50) NOT NULL DEFAULT 'active',
  approvals_required INT DEFAULT 0,
  last_run TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Audit events (append-only)
CREATE TABLE IF NOT EXISTS audit_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_type VARCHAR(100) NOT NULL,
  actor VARCHAR(255) NOT NULL,
  action VARCHAR(100) NOT NULL,
  resource_type VARCHAR(100) NOT NULL,
  resource_id VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'success',
  message TEXT DEFAULT '',
  ip_address VARCHAR(45) DEFAULT '',
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Policies table
CREATE TABLE IF NOT EXISTS policies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT DEFAULT '',
  framework VARCHAR(100) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'active',
  severity VARCHAR(50) NOT NULL DEFAULT 'medium',
  triggers TEXT[] DEFAULT '{}',
  actions TEXT[] DEFAULT '{}',
  approval_path TEXT[] DEFAULT '{}',
  rego_policy TEXT DEFAULT '',
  affected_assets INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_assets_type ON ai_assets(type);
CREATE INDEX idx_assets_status ON ai_assets(status);
CREATE INDEX idx_assets_department ON ai_assets(department);
CREATE INDEX idx_audit_actor ON audit_events(actor);
CREATE INDEX idx_audit_type ON audit_events(event_type);
CREATE INDEX idx_audit_created ON audit_events(created_at);
CREATE INDEX idx_policies_framework ON policies(framework);
CREATE INDEX idx_policies_status ON policies(status);

-- Enable row-level security
ALTER TABLE ai_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE policies ENABLE ROW LEVEL SECURITY;

-- Seed data
INSERT INTO ai_assets (name, type, description, owner, department, risk_score, trust_score, compliance_score, status, model_type, monthly_cost) VALUES
  ('Atlas-GPT', 'LLM', 'Enterprise LLM for customer support', 'Alice Chen', 'Engineering', 45.2, 88.5, 92.1, 'active', 'GPT-4', 12500.00),
  ('Nova-BERT', 'NLP', 'Text classification pipeline', 'Bob Martinez', 'Marketing', 28.7, 95.2, 87.3, 'active', 'BERT-Large', 8400.00),
  ('Aurora-GenAI', 'Generation Pipeline', 'Content generation platform', 'Carol Smith', 'Product', 62.1, 72.8, 65.4, 'active', 'Claude-3', 22300.00),
  ('Odin-Vision', 'Vision AI', 'Image recognition service', 'David Kim', 'Operations', 34.5, 91.3, 78.9, 'paused', 'ViT-Large', 5600.00),
  ('Vega-Rec', 'Recommendation Engine', 'Product recommendation system', 'Eva Johansson', 'Engineering', 51.8, 81.0, 74.2, 'active', 'GPT-4', 18900.00);
