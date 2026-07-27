# ISO 42001 — AI Management System Compliance Pack
# Policy rules for AI governance management system

package ai_gos.iso_42001

# AI Policy (Clause 5.2)
default has_ai_policy = false
has_ai_policy = true { data.ai_gos.policies[_].scope[_] == "ai_governance" }

# Risk Assessment (Clause 6.1)
default has_risk_assessment = false
has_risk_assessment = true { data.ai_gos.risks[_].score > 0 }

# AI System Inventory (Clause 7.1)
default has_inventory = false
has_inventory = true { data.ai_gos.assets[_].id != "" }

# Competence (Clause 7.2)
default has_training_record = false
has_training_record = true { data.ai_gos.metadata.training_records > 0 }

# Operational Monitoring (Clause 8.1)
default has_monitoring = false
has_monitoring = true { data.ai_gos.telemetry[_].latency_ms > 0 }

# Nonconformity & Corrective Action (Clause 10.1)
default has_incident_response = false
has_incident_response = true { data.ai_gos.incidents[_].status == "resolved" }

# Overall compliance score
compliance_score = score {
    items := [has_ai_policy, has_risk_assessment, has_inventory, has_training_record, has_monitoring, has_incident_response]
    passed := count([x | x := items[_]; x == true])
    score := (passed / count(items)) * 100
}
