# HIPAA — Health Insurance Portability and Accountability Act Compliance Pack
# Privacy and security rules for AI processing protected health information (PHI)

package ai_gos.hipaa

# 45 CFR 164.306 — Security standards (confidentiality, integrity, availability)
default phi_protected = false
phi_protected = true { data.ai_gos.security.phi_handling == "enabled" }

# 45 CFR 164.308 — Administrative safeguards (risk analysis)
default risk_analysis = false
risk_analysis = true { data.ai_gos.risks[_].score > 0 }

# 45 CFR 164.310 — Physical safeguards
default physical_safeguards = false
physical_safeguards = true { data.ai_gos.security.physical_access_control == "enforced" }

# 45 CFR 164.312 — Technical safeguards (encryption, access control)
default technical_safeguards = false
technical_safeguards = true { data.ai_gos.security.encryption != "" }

# 45 CFR 164.502 — Minimum necessary rule
default minimum_necessary = false
minimum_necessary = true { data.ai_gos.data_processing[_].min_necessary == true }

# 45 CFR 164.308(a)(5) — Workforce training
default workforce_training = false
workforce_training = true { data.ai_gos.metadata.training_records > 0 }

# 45 CFR 164.316 — Documentation and retention
default documentation = false
documentation = true { data.ai_gos.audits[_].retention_days >= 365 }

# Business associate agreements (45 CFR 164.308(b))
default has_business_associate_agreement = false
has_business_associate_agreement = true { data.ai_gos.metadata.baa_count > 0 }

# Overall compliance score
compliance_score = score {
    items := [phi_protected, risk_analysis, physical_safeguards, technical_safeguards, minimum_necessary, workforce_training, documentation, has_business_associate_agreement]
    passed := count([x | x := items[_]; x == true])
    score := (passed / count(items)) * 100
}
