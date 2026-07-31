# GDPR — General Data Protection Regulation Compliance Pack
# Data protection obligations for AI systems processing EU personal data

package ai_gos.gdpr

# Art. 5 — Lawfulness, fairness and transparency
default lawful_basis = false
lawful_basis = true { data.ai_gos.data_processing[_].lawful_basis != "" }

# Art. 15 — Right of access / Art. 17 — Right to erasure
default subject_rights = false
subject_rights = true { data.ai_gos.data_processing[_].subject_rights_enabled == true }

# Art. 25 — Data protection by design and by default
default privacy_by_design = false
privacy_by_design = true { data.ai_gos.security.privacy_by_design == true }

# Art. 30 — Records of processing activities
default records_of_processing = false
records_of_processing = true { data.ai_gos.audits[_].type == "data_processing" }

# Art. 32 — Security of processing
default security_of_processing = false
security_of_processing = true { data.ai_gos.security.encryption != "" }

# Art. 35 — Data protection impact assessment (DPIA)
default dpia_completed = false
dpia_completed = true { data.ai_gos.metadata.dpia_status == "approved" }

# Art. 33/34 — Breach notification
default breach_notification = false
breach_notification = true { data.ai_gos.incidents[_].notified_within_72h == true }

# Overall compliance score
compliance_score = score {
    items := [lawful_basis, subject_rights, privacy_by_design, records_of_processing, security_of_processing, dpia_completed, breach_notification]
    passed := count([x | x := items[_]; x == true])
    score := (passed / count(items)) * 100
}
