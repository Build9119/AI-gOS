# PCI DSS — Payment Card Industry Data Security Standard Compliance Pack
# Security requirements for AI-assisted payment card transaction processing

package ai_gos.pci_dss

# Req 1 — Install and maintain network security controls (firewalls)
default network_security = false
network_security = true { data.ai_gos.security.firewall_enabled == true }

# Req 3 — Protect stored account data
default protect_cardholder_data = false
protect_cardholder_data = true { data.ai_gos.security.cardholder_data_encrypted == true }

# Req 4 — Encrypt transmission of cardholder data
default encrypt_transmission = false
encrypt_transmission = true { data.ai_gos.security.encryption == "at_rest_and_in_transit" }

# Req 7 — Restrict access to cardholder data
default restrict_access = false
restrict_access = true { data.ai_gos.identities[_].access_control == "enforced" }

# Req 8 — Identify and authenticate access (MFA)
default strong_authentication = false
strong_authentication = true { data.ai_gos.security.mfa_enabled == true }

# Req 10 — Log and monitor all access
default logging_monitoring = false
logging_monitoring = true { data.ai_gos.telemetry[_].log_enabled == true }

# Req 11 — Regularly test security systems
default security_testing = false
security_testing = true { data.ai_gos.metadata.last_pen_test != "" }

# Req 12 — Maintain an information security policy
default security_policy = false
security_policy = true { data.ai_gos.policies[_].scope[_] == "information_security" }

# Overall compliance score
compliance_score = score {
    items := [network_security, protect_cardholder_data, encrypt_transmission, restrict_access, strong_authentication, logging_monitoring, security_testing, security_policy]
    passed := count([x | x := items[_]; x == true])
    score := (passed / count(items)) * 100
}
