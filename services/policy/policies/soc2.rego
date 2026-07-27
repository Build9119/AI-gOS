# SOC 2 — Security, Availability, Processing Integrity, Confidentiality, Privacy
# Trust Services Criteria compliance

package ai_gos.soc2

# Security — Protect against unauthorized access
default security_controls = false
security_controls = true { data.ai_gos.security[_].mitigated == true }

# Availability — System is available for operation
default availability_controls = false
availability_controls = true { count(data.ai_gos.telemetry) > 0 }

# Processing Integrity — Processing is complete and accurate
default integrity_controls = false
integrity_controls = true { data.ai_gos.telemetry[_].status_code < 500 }

# Confidentiality — Information is protected
default confidentiality_controls = false
confidentiality_controls = true { data.ai_gos.policies[_].framework == "SOC 2" }

# Privacy — Personal information is collected and used appropriately
default privacy_controls = false
privacy_controls = true { data.ai_gos.policies[_].name == "Data Privacy Protection" }

# Combined SOC 2 score
soc2_score = score {
    items := [security_controls, availability_controls, integrity_controls, confidentiality_controls, privacy_controls]
    passed := count([x | x := items[_]; x == true])
    score := (passed / count(items)) * 100
}
