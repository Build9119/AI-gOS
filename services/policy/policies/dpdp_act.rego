# India DPDP Act 2023 — Digital Personal Data Protection Act Compliance Pack
# Consent, notice, and data-principal rights for AI systems in India

package ai_gos.dpdp_act

# Sec 5 — Notice for processing personal data
default notice_given = false
notice_given = true { data.ai_gos.data_processing[_].notice_provided == true }

# Sec 6 — Consent for processing personal data
default consent_obtained = false
consent_obtained = true { data.ai_gos.data_processing[_].consent == "explicit" }

# Sec 8 — Rights of data principal (access, correction, erasure)
default principal_rights = false
principal_rights = true { data.ai_gos.data_processing[_].subject_rights_enabled == true }

# Sec 9 — Grievance redressal
default grievance_redressal = false
grievance_redressal = true { data.ai_gos.metadata.grievance_officer != "" }

# Sec 10 — Security safeguards
default security_safeguards = false
security_safeguards = true { data.ai_gos.security.encryption != "" }

# Sec 11 — Data breach notification
default breach_notification = false
breach_notification = true { data.ai_gos.metadata.breach_notify_period_hours <= 72 }

# Sec 12 — Data protection officer / representative
default dpo_appointed = false
dpo_appointed = true { data.ai_gos.metadata.dpo_appointed == true }

# Sec 17 — Consent manager for personal data
default consent_manager = false
consent_manager = true { data.ai_gos.metadata.consent_manager_engaged == true }

# Overall compliance score
compliance_score = score {
    items := [notice_given, consent_obtained, principal_rights, grievance_redressal, security_safeguards, breach_notification, dpo_appointed, consent_manager]
    passed := count([x | x := items[_]; x == true])
    score := (passed / count(items)) * 100
}
