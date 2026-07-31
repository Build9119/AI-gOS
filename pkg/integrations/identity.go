package integrations

import (
	"context"
	"fmt"
)

// SSOProtocol enumerates supported single-sign-on protocol families.
type SSOProtocol string

const (
	SSOOIDC SSOProtocol = "OIDC"
	SSOSAML SSOProtocol = "SAML2"
)

// SCIMDirection describes how identities are provisioned.
type SCIMDirection string

const (
	SCIMInbound  SCIMDirection = "inbound"  // IdP pushes users/groups into AI-GOS
	SCIMOutbound SCIMDirection = "outbound" // AI-GOS provisions into the IdP
)

// IdentityProvider abstracts external identity providers (Okta, Ping,
// Keycloak, Entra ID) behind OIDC / SAML 2.0 / SCIM so AI-GOS policy
// decisions can bind to enterprise groups, roles, and attributes.
type IdentityProvider struct {
	ID           string       `json:"id"`
	Name         string       `json:"name"`
	Protocols    []SSOProtocol `json:"protocols"`
	SCIM         *SCIMDirection `json:"scim,omitempty"`
	Issuer       string       `json:"issuer,omitempty"`
	DiscoveryURL string       `json:"discovery_url,omitempty"`
}

// Authenticator validates a user token and returns their identity attributes.
type Authenticator interface {
	// VerifyToken validates an OIDC/SAML token and returns subject claims.
	VerifyToken(ctx context.Context, token string) (map[string]string, error)
	// UserGroups returns the groups a subject belongs to for policy binding.
	UserGroups(ctx context.Context, subject string) ([]string, error)
}

// WellKnownIDPs returns the certified identity integrations AI-GOS ships with.
func WellKnownIDPs() []IdentityProvider {
	return []IdentityProvider{
		{ID: "okta", Name: "Okta", Protocols: []SSOProtocol{SSOOIDC, SSOSAML}, SCIM: ptr(SCIMInbound), Issuer: "https://{org}.okta.com"},
		{ID: "ping", Name: "Ping Identity", Protocols: []SSOProtocol{SSOOIDC, SSOSAML}, SCIM: ptr(SCIMInbound), Issuer: "https://{env}.pingone.com"},
		{ID: "keycloak", Name: "Keycloak", Protocols: []SSOProtocol{SSOOIDC, SSOSAML}, SCIM: ptr(SCIMInbound)},
		{ID: "entra", Name: "Microsoft Entra ID", Protocols: []SSOProtocol{SSOOIDC, SSOSAML}, SCIM: ptr(SCIMInbound), Issuer: "https://login.microsoftonline.com/{tenant}"},
	}
}

// MatchIDP resolves a provider by ID or returns a descriptive error.
func MatchIDP(id string) (*IdentityProvider, error) {
	for _, p := range WellKnownIDPs() {
		if p.ID == id {
			return &p, nil
		}
	}
	return nil, fmt.Errorf("unsupported identity provider %q", id)
}

func ptr(d SCIMDirection) *SCIMDirection { return &d }
