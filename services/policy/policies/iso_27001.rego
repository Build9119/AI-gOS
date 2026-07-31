# ISO 27001 — Information Security Management Compliance Pack
# Policy rules for ISMS controls mapped to AI assets

package ai_gos.iso_27001

# A.5.1 Management direction for security
default has_security_policy = false
has_security_policy = true { data.ai_gos.policies[_].scope[_] == "information_security" }

# A.6.2 Mobile/teleworking device security
default has_device_policy = false
has_device_policy = true { data.ai_gos.assets[_].type == "endpoint" }

# A.8.1 Asset management
default has_asset_inventory = false
has_asset_inventory = true { data.ai_gos.assets[_].id != "" }

# A.9.2 User access management
default has_access_control = false
has_access_control = true { data.ai_gos.identities[_].access_control == "enforced" }

# A.10.1 Cryptographic controls
default has_crypto_controls = false
has_crypto_controls = true { data.ai_gos.security.encryption == "at_rest_and_in_transit" }

# A.12.4 Logging and monitoring
default has_logging = false
has_logging = true { data.ai_gos.telemetry[_].log_enabled == true }

# A.16.1 Incident management
default has_incident_response = false
has_incident_response = true { data.ai_gos.incidents[_].status == "resolved" }

# A.18.2 Compliance with legal and contractual requirements
default has_compliance_review = false
has_compliance_review = true { data.ai_gos.audits[_].status == "passed" }

# Overall compliance score
compliance_score = score {
    items := [has_security_policy, has_device_policy, has_asset_inventory, has_access_control, has_crypto_controls, has_logging, has_incident_response, has_compliance_review]
    passed := count([x | x := items[_]; x == true])
    score := (passed / count(items)) * 100
}
