"""
AI-GOS: Artificial Intelligence Governance Operating System
World's First AI Governance Operating System
"""

import asyncio
import json
import math
import random
import uuid
from datetime import datetime, timedelta
from typing import Optional

from fastapi import FastAPI, Request, WebSocket, WebSocketDisconnect, Query
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from jinja2 import Environment, FileSystemLoader, select_autoescape
from pydantic import BaseModel

# ─── App Setup ───────────────────────────────────────────────────────────────

app = FastAPI(
    title="AI-GOS | AI Governance Operating System",
    description="The World's First AI Governance Operating System",
    version="1.0.0",
)

# Custom Jinja2 environment to avoid cache key issues on Python 3.14
jinja_env = Environment(
    loader=FileSystemLoader("templates"),
    autoescape=select_autoescape(["html", "xml"]),
    cache_size=0,  # Disable template cache
    auto_reload=False,
)
templates = Jinja2Templates(env=jinja_env)
app.mount("/static", StaticFiles(directory="static"), name="static")

# ─── Data Models ─────────────────────────────────────────────────────────────

class AIAsset(BaseModel):
    id: str
    name: str
    type: str
    description: str
    owner: str
    department: str
    risk_score: float
    trust_score: float
    compliance_score: float
    status: str
    version: str
    last_active: str
    created_at: str
    risk_badge: str
    compliance_badge: str
    monthly_cost: float
    usage_count: int

class AIAgent(BaseModel):
    id: str
    name: str
    description: str
    tools: list[str]
    memory_type: str
    apis: list[str]
    workflows: list[str]
    status: str
    approvals_required: int
    last_run: str
    connections: list[str]

class Policy(BaseModel):
    id: str
    name: str
    description: str
    framework: str
    status: str
    severity: str
    triggers: list[str]
    actions: list[str]
    approval_path: list[str]
    affected_assets: int
    last_enforced: str
    created_at: str

class Risk(BaseModel):
    id: str
    title: str
    description: str
    type: str
    severity: str
    score: float
    status: str
    affected_assets: list[str]
    department: str
    discovered_at: str
    mitigated_at: Optional[str] = None
    owner: str

class ComplianceFramework(BaseModel):
    id: str
    name: str
    description: str
    score: float
    controls_total: int
    controls_passed: int
    controls_failed: int
    status: str
    last_audit: str
    next_audit: str

class SecurityIncident(BaseModel):
    id: str
    title: str
    type: str
    severity: str
    status: str
    timestamp: str
    source: str
    affected_asset: str
    description: str
    mitigated: bool

class CostMetric(BaseModel):
    id: str
    asset_id: str
    asset_name: str
    department: str
    monthly_cost: float
    cost_per_token: float
    cost_per_request: float
    tokens_used: int
    requests_count: int
    gpu_cost: float
    api_cost: float
    infrastructure_cost: float
    trend: list[dict]  # monthly cost trend

class PerformanceMetric(BaseModel):
    id: str
    asset_id: str
    asset_name: str
    model_type: str
    latency_p50: float
    latency_p95: float
    latency_p99: float
    accuracy: float
    hallucination_rate: float
    error_rate: float
    throughput: int
    score: float

class ResourceMetric(BaseModel):
    id: str
    asset_id: str
    asset_name: str
    gpu_utilization: float
    gpu_memory_used: float
    gpu_memory_total: float
    token_input_total: int
    token_output_total: int
    compute_hours: float
    memory_usage: float
    cost_efficiency: float

class OptimizationRecommendation(BaseModel):
    id: str
    title: str
    category: str
    description: str
    potential_savings: float
    effort: str
    impact: str
    status: str
    asset_id: str
    asset_name: str

# ─── Mock Data Generator ──────────────────────────────────────────────────────

# Shared constants used across functions
DEPARTMENTS = ["Engineering", "Marketing", "Finance", "HR", "Operations", "Legal", "Product"]
STATUSES = ["active", "paused", "deprecated", "review"]
ASSET_TYPES = ["LLM", "Chatbot", "AI Agent", "Copilot", "Recommendation Engine",
               "Classification Model", "Generation Pipeline", "Analytics AI",
               "Search AI", "Code Assistant", "Document AI", "Vision AI"]
FRAMEWORKS = ["GDPR", "SOC 2", "HIPAA", "ISO 42001", "NIST AI RMF", "EU AI Act",
              "CCPA", "PCI DSS", "FedRAMP"]
RISK_TYPES = ["Bias", "Hallucination", "Data Leakage", "Security", "Compliance",
              "Operational", "Reputational", "Privacy"]
INCIDENT_TYPES = ["Prompt Injection", "Data Leakage", "Jailbreak", "Abuse",
                  "Model Extraction", "Inversion Attack", "Output Manipulation"]
OWNERS = ["Alice Chen", "Bob Martinez", "Carol Smith", "David Kim", "Eva Johansson",
          "Frank Wilson", "Grace Patel", "Henry Zhao", "Iris Nakamura"]
SEVERITIES = ["critical", "high", "medium", "low"]


def generate_mock_data():
    """Generate comprehensive mock data for the AI-GOS platform."""

    departments = DEPARTMENTS
    statuses = STATUSES
    asset_types = ASSET_TYPES
    frameworks = FRAMEWORKS
    risk_types = RISK_TYPES
    incident_types = INCIDENT_TYPES
    owners = OWNERS
    severities = SEVERITIES

    assets = []
    agents = []
    policies = []
    risks = []
    compliance = []
    incidents = []

    # Generate AI Assets
    for i in range(24):
        created = datetime.now() - timedelta(days=random.randint(30, 365))
        last_active = datetime.now() - timedelta(
            hours=random.randint(0, 72) if random.random() > 0.3 else random.randint(0, 720)
        )
        risk_score = round(random.uniform(5, 95), 1)
        trust_score = round(random.uniform(10, 100), 1)
        compliance_score = round(random.uniform(15, 100), 1)

        def badge(score):
            if score >= 80: return "low"
            if score >= 60: return "medium"
            if score >= 40: return "high"
            return "critical"

        assets.append(AIAsset(
            id=f"ai-{uuid.uuid4().hex[:8]}",
            name=f"{random.choice(['Atlas', 'Nova', 'Aurora', 'Odin', 'Vega', 'Sage', 'Luna', 'Aether', 'Pulse', 'Clarity', 'Synth', 'Zephyr', 'Orion', 'Helix', 'Nexus', 'Prime', 'Dynamo', 'Cortex', 'Flux', 'Zenith', 'Echo', 'Apex', 'Nimbus', 'Sol'])}-{random.choice(['GPT', 'BERT', 'LLM', 'GenAI', 'ML', 'NLP', 'CV', 'ASR', 'DM', 'RL'])}" if random.random() > 0.3 else f"AI-{random.choice(['Assistant', 'Bot', 'Copilot', 'Engine', 'Pipeline', 'Service', 'Analyzer', 'Monitor', 'Scanner', 'Generator'])}-{i}",
            type=random.choice(asset_types),
            description=f"Enterprise AI system for {random.choice(['customer support', 'code generation', 'data analysis', 'content creation', 'fraud detection', 'recommendation', 'document processing', 'conversation', 'image recognition', 'predictive analytics'])}",
            owner=random.choice(owners),
            department=random.choice(departments),
            risk_score=risk_score,
            trust_score=trust_score,
            compliance_score=compliance_score,
            status=random.choices(statuses, weights=[0.6, 0.15, 0.05, 0.2])[0],
            version=f"{random.randint(1,4)}.{random.randint(0,9)}.{random.randint(0,20)}",
            last_active=last_active.strftime("%Y-%m-%dT%H:%M:%SZ"),
            created_at=created.strftime("%Y-%m-%dT%H:%M:%SZ"),
            risk_badge=badge(risk_score),
            compliance_badge=badge(100 - compliance_score),
            monthly_cost=round(random.uniform(500, 50000), 2),
            usage_count=random.randint(100, 500000),
        ))

    # Generate AI Agents
    for i in range(12):
        agent_tools = random.sample(["WebSearch", "CodeExecution", "FileSystem", "DatabaseQuery",
                                      "EmailClient", "SlackAPI", "CalendarAccess", "APIGateway",
                                      "DataPipeline", "WebScraper", "DocumentStore", "ImageGen",
                                      "AnalyticsEngine", "NotificationService"],
                                     random.randint(2, 6))
        agent_apis = random.sample(["OpenAI", "Anthropic", "GoogleAI", "Cohere", "HuggingFace",
                                     "AWS Bedrock", "Azure OpenAI", "GCP Vertex", "LangChain",
                                     "LlamaIndex", "Pinecone", "Weaviate", "Chroma"],
                                    random.randint(1, 5))
        agent_workflows = random.sample(["Data Processing", "Report Generation", "Approval Flow",
                                          "Incident Response", "Audit Trail", "Compliance Check",
                                          "Risk Assessment", "Asset Discovery"],
                                         random.randint(1, 4))
        connections = random.sample([a.id for a in assets], random.randint(2, 5))

        agents.append(AIAgent(
            id=f"agt-{uuid.uuid4().hex[:8]}",
            name=f"{random.choice(['Titan', 'Spark', 'Quantum', 'Fusion', 'Stream', 'Pulse', 'Beacon', 'Vertex', 'Cascade', 'Warden'])}-Agent-{i}",
            description=f"Autonomous AI agent for {random.choice(['data orchestration', 'security monitoring', 'compliance validation', 'risk analysis', 'incident response', 'policy enforcement', 'asset discovery', 'audit automation'])}",
            tools=agent_tools,
            memory_type=random.choice(["Vector Store", "Short-term Buffer", "Knowledge Graph", "Hybrid Memory"]),
            apis=agent_apis,
            workflows=agent_workflows,
            status=random.choices(statuses, weights=[0.65, 0.1, 0.05, 0.2])[0],
            approvals_required=random.randint(0, 3),
            last_run=(datetime.now() - timedelta(minutes=random.randint(1, 1440))).strftime("%Y-%m-%dT%H:%M:%SZ"),
            connections=connections,
        ))

    # Generate Policies
    policy_names = [
        "AI Ethics & Fairness Policy", "Data Privacy Protection", "Model Security Standards",
        "Output Guardrails", "Access Control Policy", "Audit & Traceability",
        "Vendor AI Governance", "Incident Response Protocol", "Bias Mitigation Framework",
        "Shadow AI Prevention", "AI Procurement Policy", "Human-in-the-Loop Mandate",
        "Model Versioning Standards", "Data Retention Policy", "Cross-border AI Compliance"
    ]
    for i in range(min(15, len(policy_names))):
        policies.append(Policy(
            id=f"pol-{uuid.uuid4().hex[:8]}",
            name=policy_names[i],
            description=f"Governance policy for {policy_names[i].lower()} covering enterprise AI compliance",
            framework=random.choice(frameworks),
            status=random.choices(["active", "draft", "review", "archived"], weights=[0.5, 0.2, 0.2, 0.1])[0],
            severity=random.choice(severities),
            triggers=random.sample(["New Asset Detected", "Anomaly Score > 80", "Unapproved API Call",
                                     "Data Export Detected", "Model Update", "User Report",
                                     "Scheduled Review", "Compliance Scan"], random.randint(2, 4)),
            actions=random.sample(["Alert Security Team", "Auto-isolate Asset", "Quarantine Output",
                                    "Flag for Review", "Require Approval", "Log Full Trace",
                                    "Restrict Access", "Notify Owner"], random.randint(2, 4)),
            approval_path=random.sample(["Line Manager", "AI Governance Board", "CISO",
                                          "Data Protection Officer", "Compliance Officer",
                                          "Department Head"], random.randint(1, 4)),
            affected_assets=random.randint(1, 10),
            last_enforced=(datetime.now() - timedelta(hours=random.randint(1, 168))).strftime("%Y-%m-%dT%H:%M:%SZ"),
            created_at=(datetime.now() - timedelta(days=random.randint(30, 180))).strftime("%Y-%m-%dT%H:%M:%SZ"),
        ))

    # Generate Risks
    for i in range(20):
        risks.append(Risk(
            id=f"rsk-{uuid.uuid4().hex[:8]}",
            title=f"{random.choice(['Critical', 'Elevated', 'Potential', 'Detected'])} {random.choice(risk_types)} Risk - {random.choice(['Model Output', 'Training Data', 'API Access', 'User Prompt', 'System Log', 'Agent Behavior', 'Third-party Service'])} #{i}",
            description=f"Risk detected in AI system operation affecting governance compliance",
            type=random.choice(risk_types),
            severity=random.choices(severities, weights=[0.1, 0.25, 0.4, 0.25])[0],
            score=round(random.uniform(15, 98), 1),
            status=random.choices(["open", "investigating", "mitigated", "closed"], weights=[0.35, 0.3, 0.2, 0.15])[0],
            affected_assets=random.sample([a.id for a in assets], random.randint(1, 4)),
            department=random.choice(departments),
            discovered_at=(datetime.now() - timedelta(days=random.randint(0, 60))).strftime("%Y-%m-%dT%H:%M:%SZ"),
            mitigated_at=(datetime.now() - timedelta(days=random.randint(0, 30))).strftime("%Y-%m-%dT%H:%M:%SZ") if random.random() > 0.5 else None,
            owner=random.choice(owners),
        ))

    # Generate Compliance Frameworks
    for i in range(len(frameworks)):
        total = random.randint(50, 200)
        passed = random.randint(20, total - 5)
        failed = total - passed
        compliance.append(ComplianceFramework(
            id=f"cmp-{uuid.uuid4().hex[:8]}",
            name=frameworks[i],
            description=f"{frameworks[i]} compliance framework for AI governance",
            score=round((passed / total) * 100, 1),
            controls_total=total,
            controls_passed=passed,
            controls_failed=failed,
            status=random.choices(["compliant", "non-compliant", "in-progress", "not-started"], weights=[0.5, 0.15, 0.3, 0.05])[0],
            last_audit=(datetime.now() - timedelta(days=random.randint(1, 90))).strftime("%Y-%m-%d"),
            next_audit=(datetime.now() + timedelta(days=random.randint(30, 180))).strftime("%Y-%m-%d"),
        ))

    # Generate Security Incidents
    for i in range(15):
        incidents.append(SecurityIncident(
            id=f"inc-{uuid.uuid4().hex[:8]}",
            title=f"{random.choice(['Suspected', 'Confirmed', 'Blocked', 'Detected'])} {random.choice(incident_types)}",
            type=random.choice(incident_types),
            severity=random.choices(severities, weights=[0.15, 0.25, 0.4, 0.2])[0],
            status=random.choices(["open", "investigating", "resolved", "false-positive"], weights=[0.2, 0.3, 0.35, 0.15])[0],
            timestamp=(datetime.now() - timedelta(hours=random.randint(1, 720))).strftime("%Y-%m-%dT%H:%M:%SZ"),
            source=random.choice(["External API", "User Prompt", "Agent Output", "Model Response",
                                   "Training Pipeline", "Data Upload", "Third-party Integration"]),
            affected_asset=random.choice(assets).name if assets else "Unknown",
            description=f"{random.choice(incident_types)} attempt detected and {'blocked' if random.random() > 0.5 else 'logged'}",
            mitigated=random.choice([True, False]),
        ))

    return assets, agents, policies, risks, compliance, incidents

# Initialize data
ASSETS, AGENTS, POLICIES, RISKS, COMPLIANCE, INCIDENTS = generate_mock_data()

# ─── Optimization Data Generator ─────────────────────────────────────────────

def generate_optimize_data(assets):
    """Generate comprehensive optimization metrics based on asset data."""
    costs = []
    performances = []
    resources = []
    recommendations = []

    model_families = {
        "LLM": "GPT-4",
        "Chatbot": "GPT-3.5",
        "AI Agent": "Claude-3",
        "Copilot": "Codex",
        "Recommendation Engine": "BERT-Large",
        "Classification Model": "RoBERTa",
        "Generation Pipeline": "Stable Diffusion",
        "Analytics AI": "Regression-v2",
        "Search AI": "Embedding-v3",
        "Code Assistant": "StarCoder",
        "Document AI": "LayoutLM",
        "Vision AI": "ViT-Large",
    }

    for asset in assets:
        aid = asset.id

        # Cost metrics
        base_monthly = asset.monthly_cost
        tokens = random.randint(500000, 50000000)
        requests = random.randint(10000, 500000)
        cost_per_tok = round(base_monthly / tokens * 1000, 6) if tokens else 0
        cost_per_req = round(base_monthly / requests, 4) if requests else 0

        trend = []
        for m in range(6):
            month = (datetime.now().replace(day=1) - timedelta(days=30 * (5 - m)))
            trend.append({
                "month": month.strftime("%Y-%m"),
                "cost": round(base_monthly * (0.7 + 0.6 * (m / 5) + random.uniform(-0.05, 0.05)), 2),
                "tokens": int(tokens * (0.5 + 0.5 * (m / 5) + random.uniform(-0.02, 0.02))),
            })

        costs.append(CostMetric(
            id=f"cost-{uuid.uuid4().hex[:8]}",
            asset_id=aid,
            asset_name=asset.name,
            department=asset.department,
            monthly_cost=base_monthly,
            cost_per_token=cost_per_tok,
            cost_per_request=cost_per_req,
            tokens_used=tokens,
            requests_count=requests,
            gpu_cost=round(base_monthly * random.uniform(0.3, 0.6), 2),
            api_cost=round(base_monthly * random.uniform(0.15, 0.35), 2),
            infrastructure_cost=round(base_monthly * random.uniform(0.1, 0.25), 2),
            trend=trend,
        ))

        # Performance metrics
        latency_base = random.uniform(50, 2000)
        performances.append(PerformanceMetric(
            id=f"perf-{uuid.uuid4().hex[:8]}",
            asset_id=aid,
            asset_name=asset.name,
            model_type=model_families.get(asset.type, "Custom Model"),
            latency_p50=round(latency_base, 1),
            latency_p95=round(latency_base * random.uniform(1.5, 3.0), 1),
            latency_p99=round(latency_base * random.uniform(2.5, 5.0), 1),
            accuracy=round(random.uniform(82, 99.5), 1),
            hallucination_rate=round(random.uniform(0.1, 8.0), 2),
            error_rate=round(random.uniform(0.5, 12.0), 2),
            throughput=random.randint(50, 5000),
            score=round(random.uniform(60, 98), 1),
        ))

        # Resource metrics
        gpu_total = random.choice([16, 32, 64, 80, 160])
        resources.append(ResourceMetric(
            id=f"res-{uuid.uuid4().hex[:8]}",
            asset_id=aid,
            asset_name=asset.name,
            gpu_utilization=round(random.uniform(15, 95), 1),
            gpu_memory_used=round(random.uniform(4, gpu_total * 0.95), 1),
            gpu_memory_total=gpu_total,
            token_input_total=random.randint(200000, 20000000),
            token_output_total=random.randint(100000, 10000000),
            compute_hours=round(random.uniform(100, 2000), 1),
            memory_usage=round(random.uniform(2, 64), 1),
            cost_efficiency=round(random.uniform(0.3, 0.95), 2),
        ))

    # Generate recommendations
    rec_templates = [
        ("Reduce model size for {name}", "cost", "Switch to a distilled model variant to reduce compute costs by up to 40%", 5000, "medium", "high"),
        ("Optimize prompt length for {name}", "cost", "Average prompt length exceeds optimal range. Truncating could save 25% on token costs", 3200, "low", "medium"),
        ("Upgrade GPU allocation for {name}", "performance", "Current GPU utilization is below 40%. Rightsizing could improve efficiency", 2000, "high", "medium"),
        ("Enable response caching for {name}", "latency", "Implement semantic caching to reduce p95 latency by 60% for repeated queries", 1500, "low", "high"),
        ("Fine-tune model for {name}", "accuracy", "Domain-specific fine-tuning could improve accuracy by 5-12%", 8000, "high", "high"),
        ("Batch process optimization for {name}", "cost", "Batching requests could reduce per-request cost by 35%", 4500, "medium", "high"),
        ("Hallucination guardrails for {name}", "quality", "Implement retrieval-augmented generation to reduce hallucination rate", 3000, "medium", "high"),
        ("Quantize model weights for {name}", "performance", "Model quantization reduces memory footprint by 4x with minimal accuracy loss", 3500, "medium", "high"),
        ("Implement request throttling for {name}", "cost", "Rate limiting reduces peak infrastructure costs by smoothing demand", 2200, "low", "medium"),
    ]

    for asset in random.sample(assets, min(9, len(assets))):
        template = random.choice(rec_templates)
        recommendations.append(OptimizationRecommendation(
            id=f"rec-{uuid.uuid4().hex[:8]}",
            title=template[0],
            category=template[1],
            description=template[2],
            potential_savings=template[3],
            effort=template[4],
            impact=template[5],
            status=random.choice(["pending", "in-progress", "implemented", "dismissed"]),
            asset_id=asset.id,
            asset_name=asset.name,
        ))

    # Monthly trend data for the optimize dashboard
    monthly_trend = []
    for m in range(12):
        month = (datetime.now().replace(day=1) - timedelta(days=30 * (11 - m)))
        monthly_trend.append({
            "month": month.strftime("%b"),
            "total_cost": round(sum(c.trend[m if m < len(c.trend) else -1]["cost"] for c in costs), 2),
            "total_tokens": sum(c.trend[m if m < len(c.trend) else -1]["tokens"] for c in costs),
            "avg_latency": round(random.uniform(80, 400), 1),
            "avg_accuracy": round(87 + 5 * (m / 11) + random.uniform(-1, 1), 1),
            "avg_hallucination": round(max(0.1, 5 - 3 * (m / 11) + random.uniform(-0.5, 0.5)), 2),
            "gpu_utilization": round(45 + 25 * (m / 11) + random.uniform(-5, 5), 1),
        })

    return costs, performances, resources, recommendations, monthly_trend

# Generate optimization data
OPTIMIZE_COSTS, OPTIMIZE_PERFORMANCE, OPTIMIZE_RESOURCES, OPTIMIZE_RECOMMENDATIONS, OPTIMIZE_TREND = generate_optimize_data(ASSETS)

# ─── Helper Functions ─────────────────────────────────────────────────────────

def get_dashboard_metrics():
    """Compute executive dashboard metrics from mock data."""
    total_assets = len(ASSETS)
    active_assets = sum(1 for a in ASSETS if a.status == "active")
    total_agents = len(AGENTS)
    active_agents = sum(1 for a in AGENTS if a.status == "active")
    open_risks = sum(1 for r in RISKS if r.status in ("open", "investigating"))
    open_incidents = sum(1 for i in INCIDENTS if i.status in ("open", "investigating"))

    avg_risk = round(sum(a.risk_score for a in ASSETS) / total_assets, 1) if total_assets else 0
    avg_trust = round(sum(a.trust_score for a in ASSETS) / total_assets, 1) if total_assets else 0
    avg_compliance = round(sum(a.compliance_score for a in ASSETS) / total_assets, 1) if total_assets else 0
    total_spend = round(sum(a.monthly_cost for a in ASSETS), 2)

    # Recent activity timeline
    recent_events = []
    for i in range(10):
        recent_events.append({
            "id": uuid.uuid4().hex[:8],
            "type": random.choice(["policy_enforced", "risk_detected", "asset_added",
                                     "agent_run", "incident_blocked", "compliance_check",
                                     "shadow_ai_detected", "approval_required"]),
            "message": random.choice([
                "Policy 'AI Ethics & Fairness' enforced on 3 assets",
                f"New risk detected: {random.choice(RISK_TYPES)} anomaly in AI-{random.randint(1,20)}",
                f"Shadow AI asset discovered in {random.choice(DEPARTMENTS)}",
                f"Agent '{random.choice(AGENTS).name if AGENTS else 'Warden'}' completed compliance scan",
                "Prompt injection attempt blocked - Asset Atlas-GPT",
                f"Compliance score updated: {random.choice(FRAMEWORKS)} now at {random.randint(60,100)}%",
                f"Approval required: New AI asset deployment pending",
                f"Automated audit completed - {random.randint(5,50)} controls verified",
                f"Risk mitigation approved for {random.choice(RISK_TYPES)} issue",
                f"AI agent '{random.choice(AGENTS).name if AGENTS else 'Titan'}' connected to new API" if random.random() > 0.3 else
                f"Data leakage alert: {random.choice(DEPARTMENTS)} AI system anomaly detected",
            ]),
            "severity": random.choice(["info", "warning", "critical", "success"]),
            "timestamp": (datetime.now() - timedelta(minutes=random.randint(1, 1440))).isoformat(),
        })
    recent_events.sort(key=lambda e: e["timestamp"], reverse=True)

    # Shadow AI detection
    shadow_ai_count = random.randint(3, 15)

    # Department breakdown
    dept_breakdown = {}
    for dept in set(a.department for a in ASSETS):
        dept_assets = [a for a in ASSETS if a.department == dept]
        dept_breakdown[dept] = {
            "count": len(dept_assets),
            "avg_risk": round(sum(a.risk_score for a in dept_assets) / len(dept_assets), 1),
            "avg_trust": round(sum(a.trust_score for a in dept_assets) / len(dept_assets), 1),
            "spend": round(sum(a.monthly_cost for a in dept_assets), 2),
        }

    return {
        "total_assets": total_assets,
        "active_assets": active_assets,
        "total_agents": total_agents,
        "active_agents": active_agents,
        "open_risks": open_risks,
        "open_incidents": open_incidents,
        "avg_risk_score": avg_risk,
        "avg_trust_score": avg_trust,
        "avg_compliance_score": avg_compliance,
        "total_spend": total_spend,
        "shadow_ai_count": shadow_ai_count,
        "recent_events": recent_events,
        "department_breakdown": dept_breakdown,
    }

def get_trend_data(days=30):
    """Generate time-series trend data."""
    data = []
    for i in range(days):
        d = datetime.now() - timedelta(days=days - 1 - i)
        data.append({
            "date": d.strftime("%Y-%m-%d"),
            "risk_score": round(50 + 30 * math.sin(i / 5) + random.uniform(-10, 10), 1),
            "trust_score": round(65 + 20 * math.cos(i / 7) + random.uniform(-8, 8), 1),
            "compliance_score": round(70 + 15 * math.sin(i / 10 + 1) + random.uniform(-5, 5), 1),
            "asset_count": len(ASSETS) + int(3 * math.sin(i / 12) + random.randint(-1, 2)),
            "incidents": max(0, int(3 + 2 * math.sin(i / 3) + random.randint(-1, 3))),
            "risk_count": max(0, int(10 + 5 * math.cos(i / 6) + random.randint(-2, 4))),
            "spend": round(15000 + 3000 * math.sin(i / 15) + random.uniform(-1000, 1000), 2),
        })
    return data

# ─── Routes ───────────────────────────────────────────────────────────────────

@app.get("/", response_class=HTMLResponse)
async def landing_page(request: Request):
    metrics = get_dashboard_metrics()
    return templates.TemplateResponse(
        request, "landing.html",
        {"metrics": metrics, "current_page": "landing"}
    )

@app.get("/dashboard", response_class=HTMLResponse)
async def executive_dashboard(request: Request):
    metrics = get_dashboard_metrics()
    trends = get_trend_data(30)
    return templates.TemplateResponse(
        request, "dashboard.html",
        {
            "metrics": metrics,
            "trends": trends,
            "assets": ASSETS,
            "risks_open": [r for r in RISKS if r.status in ("open", "investigating")][:8],
            "current_page": "dashboard",
        }
    )

@app.get("/assets", response_class=HTMLResponse)
async def ai_discovery(request: Request):
    return templates.TemplateResponse(
        request, "assets.html",
        {
            "assets": ASSETS,
            "asset_types": sorted(set(a.type for a in ASSETS)),
            "departments": sorted(set(a.department for a in ASSETS)),
            "current_page": "assets",
        }
    )

@app.get("/agents", response_class=HTMLResponse)
async def agent_governance(request: Request):
    return templates.TemplateResponse(
        request, "agents.html",
        {
            "agents": AGENTS,
            "assets": ASSETS,
            "current_page": "agents",
        }
    )

@app.get("/policies", response_class=HTMLResponse)
async def policy_engine(request: Request):
    return templates.TemplateResponse(
        request, "policies.html",
        {
            "policies": POLICIES,
            "frameworks": sorted(set(p.framework for p in POLICIES)),
            "current_page": "policies",
        }
    )

@app.get("/risks", response_class=HTMLResponse)
async def risk_center(request: Request):
    return templates.TemplateResponse(
        request, "risks.html",
        {
            "risks": RISKS,
            "risks_json": [r.model_dump() for r in RISKS],
            "assets": ASSETS,
            "risk_types": sorted(set(r.type for r in RISKS)),
            "departments": sorted(set(r.department for r in RISKS)),
            "current_page": "risks",
        }
    )

@app.get("/compliance", response_class=HTMLResponse)
async def compliance_center(request: Request):
    return templates.TemplateResponse(
        request, "compliance.html",
        {
            "compliance_frameworks": COMPLIANCE,
            "compliance_json": [c.model_dump() for c in COMPLIANCE],
            "current_page": "compliance",
        }
    )

@app.get("/security", response_class=HTMLResponse)
async def security_center(request: Request):
    return templates.TemplateResponse(
        request, "security.html",
        {
            "incidents": INCIDENTS,
            "incidents_json": [i.model_dump() for i in INCIDENTS],
            "assets": ASSETS,
            "current_page": "security",
        }
    )

@app.get("/copilot", response_class=HTMLResponse)
async def ai_copilot(request: Request):
    return templates.TemplateResponse(
        request, "copilot.html",
        {"current_page": "copilot"}
    )

@app.get("/optimize", response_class=HTMLResponse)
async def optimize_center(request: Request):
    return templates.TemplateResponse(
        request, "optimize.html",
        {
            "costs": OPTIMIZE_COSTS,
            "performances": OPTIMIZE_PERFORMANCE,
            "resources": OPTIMIZE_RESOURCES,
            "recommendations": OPTIMIZE_RECOMMENDATIONS,
            "monthly_trend": OPTIMIZE_TREND,
            "costs_json": [c.model_dump() for c in OPTIMIZE_COSTS],
            "performances_json": [p.model_dump() for p in OPTIMIZE_PERFORMANCE],
            "resources_json": [r.model_dump() for r in OPTIMIZE_RESOURCES],
            "recommendations_json": [r.model_dump() for r in OPTIMIZE_RECOMMENDATIONS],
            "current_page": "optimize",
        }
    )

# ─── API Endpoints ────────────────────────────────────────────────────────────

@app.get("/api/dashboard/metrics")
async def api_dashboard_metrics():
    return get_dashboard_metrics()

@app.get("/api/dashboard/trends")
async def api_dashboard_trends(days: int = 30):
    return get_trend_data(days)

@app.get("/api/assets")
async def api_assets(
    type: Optional[str] = None,
    department: Optional[str] = None,
    status: Optional[str] = None,
    search: Optional[str] = None,
):
    results = ASSETS
    if type:
        results = [a for a in results if a.type == type]
    if department:
        results = [a for a in results if a.department == department]
    if status:
        results = [a for a in results if a.status == status]
    if search:
        results = [a for a in results if search.lower() in a.name.lower() or search.lower() in a.description.lower()]
    return {"assets": [a.model_dump() for a in results], "total": len(results)}

@app.get("/api/risks/matrix")
async def api_risk_matrix():
    """Generate heatmap data for risk matrix."""
    matrix = {}
    for r in RISKS:
        sev = r.severity
        key = f"{sev}_{r.type}"
        if key not in matrix:
            matrix[key] = {"severity": sev, "type": r.type, "count": 0, "avg_score": 0}
        matrix[key]["count"] += 1
        matrix[key]["avg_score"] = (matrix[key]["avg_score"] * (matrix[key]["count"] - 1) + r.score) / matrix[key]["count"]
    return {"matrix": list(matrix.values())}

@app.get("/api/risks/trend")
async def api_risk_trend():
    """Risk discovery trend over time."""
    data = []
    for i in range(14):
        d = datetime.now() - timedelta(days=13 - i)
        data.append({
            "date": d.strftime("%Y-%m-%d"),
            "new_risks": random.randint(0, 5),
            "mitigated": random.randint(0, 3),
            "critical": random.randint(0, 2),
        })
    return {"trend": data}

@app.get("/api/compliance/summary")
async def api_compliance_summary():
    return {
        "frameworks": [f.model_dump() for f in COMPLIANCE],
        "overall_score": round(sum(f.score for f in COMPLIANCE) / len(COMPLIANCE), 1),
        "compliant_count": sum(1 for f in COMPLIANCE if f.status == "compliant"),
        "non_compliant_count": sum(1 for f in COMPLIANCE if f.status == "non-compliant"),
    }

@app.get("/api/security/summary")
async def api_security_summary():
    return {
        "total_incidents": len(INCIDENTS),
        "open_incidents": sum(1 for i in INCIDENTS if i.status in ("open", "investigating")),
        "resolved": sum(1 for i in INCIDENTS if i.status == "resolved"),
        "critical": sum(1 for i in INCIDENTS if i.severity == "critical"),
        "by_type": {t: sum(1 for i in INCIDENTS if i.type == t) for t in set(i.type for i in INCIDENTS)},
        "incidents_today": random.randint(0, 8),
    }

@app.post("/api/copilot/chat")
async def copilot_chat(request: Request):
    """Handle copilot chat messages."""
    data = await request.json()
    message = data.get("message", "")

    responses = {
        "risk": "Based on current analysis, your enterprise AI risk score is **{score}** — a **{trend}** trend. Key areas to address: {areas}. I recommend scheduling a governance review.",
        "compliance": "Your compliance posture shows **{compliant}/{total}** frameworks fully compliant. **{name}** needs attention ({score}%). Would you like me to generate an action plan?",
        "asset": "You have **{total}** AI assets across **{depts}** departments. **{active}** are active, **{shadow}** shadow AI instances detected. The highest-risk asset is **{high_risk}**.",
        "default": "I'm analyzing your AI governance posture. Here's what I can help with:\n\n• **Risk Assessment** — Get real-time risk scores and mitigation recommendations\n• **Compliance Status** — View your compliance posture across all frameworks\n• **Asset Discovery** — Explore your AI asset inventory\n• **Policy Management** — Review and enforce governance policies\n• **Security Overview** — Monitor AI security incidents and threats\n\nWhat would you like to explore?",
    }

    msg_lower = message.lower()
    if "risk" in msg_lower:
        score = get_dashboard_metrics()["avg_risk_score"]
        resp = responses["risk"].format(
            score=f"{score}/100",
            trend="increasing" if score > 60 else "stable",
            areas="Data privacy, Model bias, Shadow AI",
        )
    elif "compliance" in msg_lower:
        c = COMPLIANCE
        compliant = sum(1 for f in c if f.status == "compliant")
        worst = min(c, key=lambda x: x.score) if c else None
        resp = responses["compliance"].format(
            compliant=compliant,
            total=len(c),
            name=worst.name if worst else "N/A",
            score=worst.score if worst else 0,
        )
    elif "asset" in msg_lower or "inventory" in msg_lower or "discover" in msg_lower:
        metrics = get_dashboard_metrics()
        high_risk = max(ASSETS, key=lambda a: a.risk_score) if ASSETS else None
        resp = responses["asset"].format(
            total=metrics["total_assets"],
            depts=metrics["department_breakdown"].keys(),
            active=metrics["active_assets"],
            shadow=metrics["shadow_ai_count"],
            high_risk=high_risk.name if high_risk else "N/A",
        )
    else:
        resp = responses["default"]

    return {
        "response": resp,
        "timestamp": datetime.now().isoformat(),
        "suggestions": [
            "What's my current risk posture?",
            "Show compliance status",
            "List all AI assets",
            "Generate governance report",
            "Any security incidents?",
        ],
    }

@app.get("/api/optimize/summary")
async def api_optimize_summary():
    total_monthly = sum(c.monthly_cost for c in OPTIMIZE_COSTS)
    avg_latency = round(sum(p.latency_p50 for p in OPTIMIZE_PERFORMANCE) / len(OPTIMIZE_PERFORMANCE), 1)
    avg_accuracy = round(sum(p.accuracy for p in OPTIMIZE_PERFORMANCE) / len(OPTIMIZE_PERFORMANCE), 1)
    avg_hallucination = round(sum(p.hallucination_rate for p in OPTIMIZE_PERFORMANCE) / len(OPTIMIZE_PERFORMANCE), 2)
    total_tokens = sum(c.tokens_used for c in OPTIMIZE_COSTS)
    total_savings = sum(r.potential_savings for r in OPTIMIZE_RECOMMENDATIONS if r.status in ("pending", "in-progress"))
    return {
        "total_monthly_cost": round(total_monthly, 2),
        "avg_latency_p50": avg_latency,
        "avg_accuracy": avg_accuracy,
        "avg_hallucination_rate": avg_hallucination,
        "total_tokens": total_tokens,
        "total_tokens_millions": round(total_tokens / 1000000, 1),
        "total_gpu_hours": round(sum(r.compute_hours for r in OPTIMIZE_RESOURCES), 1),
        "avg_gpu_utilization": round(sum(r.gpu_utilization for r in OPTIMIZE_RESOURCES) / len(OPTIMIZE_RESOURCES), 1),
        "total_potential_savings": round(total_savings, 2),
        "avg_cost_efficiency": round(sum(r.cost_efficiency for r in OPTIMIZE_RESOURCES) / len(OPTIMIZE_RESOURCES), 2),
    }

@app.get("/api/optimize/trend")
async def api_optimize_trend():
    return {"trend": OPTIMIZE_TREND}

@app.get("/api/optimize/recommendations")
async def api_optimize_recommendations():
    return {"recommendations": [r.model_dump() for r in OPTIMIZE_RECOMMENDATIONS]}

# ─── WebSocket for Real-time Updates ──────────────────────────────────────────

connected_clients = set()

@app.websocket("/ws/live")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    connected_clients.add(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Echo for now — real implementation would broadcast events
            await websocket.send_text(json.dumps({
                "type": "pong",
                "timestamp": datetime.now().isoformat(),
            }))
    except WebSocketDisconnect:
        connected_clients.discard(websocket)

# ─── Main ─────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    import uvicorn
    print("""
    ╔══════════════════════════════════════════════════════════╗
    ║                                                          ║
    ║   AI-GOS — AI Governance Operating System                ║
    ║   The World's First AI Governance OS                     ║
    ║                                                          ║
    ║   Running at: http://localhost:8888                       ║
    ║                                                          ║
    ╚══════════════════════════════════════════════════════════╝
    """)
    uvicorn.run(app, host="0.0.0.0", port=8888)
