# NIST AI RMF — Risk Management Framework Compliance Pack
# Govern, Map, Measure, Manage functions

package ai_gos.nist_ai_rmf

# GOVERN — Culture of risk management
default govern_score = 0
govern_score = score {
    policies := count([x | x := data.ai_gos.policies[_]; x.status == "active"])
    score := (policies / 10) * 100
}

# MAP — Context and risks identified
default map_score = 0
map_score = score {
    assets := count(data.ai_gos.assets)
    score := (assets / 20) * 100
}

# MEASURE — Continuous monitoring
default measure_score = 0
measure_score = score {
    telemetry := count([x | x := data.ai_gos.telemetry[_]; x.latency_ms > 0])
    score := (telemetry / 50) * 100
}

# MANAGE — Treatment and response
default manage_score = 0
manage_score = score {
    mitigated := count([x | x := data.ai_gos.risks[_]; x.mitigated_at != ""])
    total := count(data.ai_gos.risks)
    score := (mitigated / total) * 100
}

# Overall NIST AI RMF score
overall_score = (govern_score + map_score + measure_score + manage_score) / 4
