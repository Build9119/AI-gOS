package db

import (
	"fmt"
	"sync"
	"time"
)

type User struct {
	ID          string   `json:"id"`
	Email       string   `json:"email"`
	Name        string   `json:"name"`
	Roles       []string `json:"roles"`
	Department  string   `json:"department"`
	Status      string   `json:"status"`
	LastLogin   string   `json:"last_login"`
	MFAEnabled  bool     `json:"mfa_enabled"`
	CreatedAt   string   `json:"created_at"`
}

type Role struct {
	ID          string   `json:"id"`
	Name        string   `json:"name"`
	Permissions []string `json:"permissions"`
	Description string   `json:"description"`
}

type APIKey struct {
	ID        string `json:"id"`
	Name      string `json:"name"`
	KeyPrefix string `json:"key_prefix"`
	Owner     string `json:"owner"`
	Role      string `json:"role"`
	Status    string `json:"status"`
	ExpiresAt string `json:"expires_at"`
	CreatedAt string `json:"created_at"`
}

type MemoryStore struct {
	mu     sync.RWMutex
	users  map[string]*User
	roles  map[string]*Role
	apiKeys map[string]*APIKey
}

func NewMemoryStore() *MemoryStore {
	return &MemoryStore{
		users:   make(map[string]*User),
		roles:   make(map[string]*Role),
		apiKeys: make(map[string]*APIKey),
	}
}

func (s *MemoryStore) Seed() {
	s.roles["role-001"] = &Role{
		ID: "role-001", Name: "admin",
		Permissions: []string{"*"},
		Description: "Full platform access",
	}
	s.roles["role-002"] = &Role{
		ID: "role-002", Name: "governance-admin",
		Permissions: []string{"governance:*", "compliance:*", "audit:*"},
		Description: "Governance and compliance management",
	}
	s.roles["role-003"] = &Role{
		ID: "role-003", Name: "security-admin",
		Permissions: []string{"security:*", "firewall:*", "dlp:*"},
		Description: "Security operations",
	}
	s.roles["role-004"] = &Role{
		ID: "role-004", Name: "developer",
		Permissions: []string{"agents:read", "models:read", "prompts:*", "workflows:execute"},
		Description: "AI developer access",
	}
	s.roles["role-005"] = &Role{
		ID: "role-005", Name: "viewer",
		Permissions: []string{"dashboard:read", "analytics:read", "inventory:read"},
		Description: "Read-only access",
	}

	users := []struct {
		id, email, name, dept, role, status string
		mfa                                 bool
	}{
		{"usr-001", "admin@ai-gos.io", "Executive Admin", "IT", "admin", "active", true},
		{"usr-002", "alice@ai-gos.io", "Alice Chen", "Engineering", "governance-admin", "active", true},
		{"usr-003", "bob@ai-gos.io", "Bob Martinez", "Security", "security-admin", "active", true},
		{"usr-004", "carol@ai-gos.io", "Carol Smith", "Engineering", "developer", "active", false},
		{"usr-005", "david@ai-gos.io", "David Kim", "Product", "developer", "active", false},
		{"usr-006", "eva@ai-gos.io", "Eva Johansson", "Finance", "viewer", "active", false},
		{"usr-007", "frank@ai-gos.io", "Frank Wilson", "Marketing", "viewer", "suspended", false},
	}

	for i, u := range users {
		s.users[u.id] = &User{
			ID: u.id, Email: u.email, Name: u.name,
			Roles:      []string{u.role},
			Department: u.dept, Status: u.status,
			MFAEnabled: u.mfa,
			LastLogin:  time.Now().Add(-time.Duration(i*24) * time.Hour).Format(time.RFC3339),
			CreatedAt:  time.Now().Add(-time.Duration(90+i*30) * 24 * time.Hour).Format(time.RFC3339),
		}
	}

	keys := []struct {
		id, name, owner, role, status string
	}{
		{"key-001", "CI/CD Pipeline Key", "usr-004", "developer", "active"},
		{"key-002", "Monitoring Service Key", "usr-002", "governance-admin", "active"},
		{"key-003", "Legacy Integration Key", "usr-005", "developer", "expired"},
	}

	for _, k := range keys {
		s.apiKeys[k.id] = &APIKey{
			ID: k.id, Name: k.name, KeyPrefix: fmt.Sprintf("aigos_%s_%s", k.role, k.id[:4]),
			Owner: k.owner, Role: k.role, Status: k.status,
			ExpiresAt: time.Now().Add(90 * 24 * time.Hour).Format(time.RFC3339),
			CreatedAt: time.Now().Add(-30 * 24 * time.Hour).Format(time.RFC3339),
		}
	}
}

func (s *MemoryStore) ListUsers() []*User {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*User, 0, len(s.users))
	for _, u := range s.users {
		result = append(result, u)
	}
	return result
}

func (s *MemoryStore) GetUser(id string) (*User, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	u, ok := s.users[id]
	return u, ok
}

func (s *MemoryStore) ListRoles() []*Role {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*Role, 0, len(s.roles))
	for _, r := range s.roles {
		result = append(result, r)
	}
	return result
}

func (s *MemoryStore) ListAPIKeys() []*APIKey {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]*APIKey, 0, len(s.apiKeys))
	for _, k := range s.apiKeys {
		result = append(result, k)
	}
	return result
}

func (s *MemoryStore) GetStats() map[string]interface{} {
	s.mu.RLock()
	defer s.mu.RUnlock()
	var active, mfaEnabled int
	for _, u := range s.users {
		if u.Status == "active" {
			active++
		}
		if u.MFAEnabled {
			mfaEnabled++
		}
	}
	return map[string]interface{}{
		"total_users":     len(s.users),
		"active_users":    active,
		"mfa_enabled":     mfaEnabled,
		"total_roles":     len(s.roles),
		"total_api_keys":  len(s.apiKeys),
	}
}
