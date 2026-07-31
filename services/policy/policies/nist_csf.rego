# NIST CSF 2.0 — Cybersecurity Framework Compliance Pack
# Govern, Identify, Protect, Detect, Respond, Recover for AI workloads

package ai_gos.nist_csf

# GV (Govern)
default govern_policy = false
govern_policy = true { data.ai_gos.policies[_].scope[_] == "ai_governance" }

default govern_risk = false
govern_risk = true { data.ai_gos.risks[_].score > 0 }

# ID (Identify)
default identify_inventory = false
identify_inventory = true { data.ai_gos.assets[_].id != "" }

# PR (Protect)
default protect_access = false
protect_access = true { data.ai_gos.identities[_].access_control == "enforced" }

default protect_encryption = false
protect_encryption = true { data.ai_gos.security.encryption != "" }

# DE (Detect)
default detect_telemetry = false
detect_telemetry = true { data.ai_gos.telemetry[_].anomaly_detection == true }

# RS (Respond)
default respond_incident = false
respond_incident = true { data.ai_gos.incidents[_].status == "resolved" }

# RC (Recover)
default recover_plan = false
recover_plan = true { data.ai_gos.metadata.recovery_plan == "tested" }

# Overall compliance score
compliance_score = score {
    items := [govern_policy, govern_risk, identify_inventory, protect_access, protect_encryption, detect_telemetry, respond_incident, recover_plan]
    passed := count([x | x := items[_]; x == true])
    score := (passed / count(items)) * 100
}
