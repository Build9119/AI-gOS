# EU AI Act — Risk Classification & Compliance Pack
# Policy rules for high-risk AI system requirements

package ai_gos.eu_ai_act

# High-risk classification (Article 6)
default is_high_risk = false
is_high_risk = true { data.ai_gos.assets[_].risk_score > 70 }

# Human oversight (Article 14)
default has_human_oversight = false
has_human_oversight = true { data.ai_gos.agents[_].approvals_required > 0 }

# Transparency obligations (Article 52)
default is_transparent = false
is_transparent = true { data.ai_gos.prompts[_].category == "system" }

# Technical documentation (Article 11)
default has_technical_doc = false
has_technical_doc = true { data.ai_gos.models[_].version != "" }

# Risk management (Article 9)
default has_risk_management = false
has_risk_management = true { data.ai_gos.risks[_].mitigated_at != "" }

# Data governance (Article 10)
default has_data_governance = false
has_data_governance = true { data.ai_gos.knowledge[_].source != "" }

# Compliance score for EU AI Act
compliance_score = score {
    items := [has_human_oversight, is_transparent, has_technical_doc, has_risk_management, has_data_governance, is_high_risk]
    passed := count([x | x := items[_]; x == true])
    score := (passed / count(items)) * 100
}
