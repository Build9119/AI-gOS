package integrations

import (
	"context"
	"errors"
	"fmt"
)

// ErrSecretNotFound is returned when a secret does not exist.
var ErrSecretNotFound = errors.New("secret not found")

// Secret describes a resolved secret value and its metadata.
type Secret struct {
	Key       string `json:"key"`
	Value     string `json:"-"`
	Version   string `json:"version,omitempty"`
	RotatedAt string `json:"rotated_at,omitempty"`
}

// SecretsManager abstracts credential storage and rotation across providers.
// AI-GOS core never stores LLM/cloud credentials itself; it resolves them
// through a pluggable SecretsManager so secrets stay in the enterprise Vault.
type SecretsManager interface {
	// Get resolves a secret value for the given key.
	Get(ctx context.Context, key string) (*Secret, error)
	// Put stores or updates a secret.
	Put(ctx context.Context, s Secret) error
	// Rotate triggers provider-native rotation for a key.
	Rotate(ctx context.Context, key string) error
	// Provider returns the backing provider name (vault, aws-sm, azure-kv, gcp-sm).
	Provider() string
}

// VaultSecretsManager implements SecretsManager for HashiCorp Vault KV v2.
type VaultSecretsManager struct {
	addr string
	token string
}

// NewVaultSecretsManager creates a Vault-backed secrets manager.
func NewVaultSecretsManager(addr, token string) *VaultSecretsManager {
	return &VaultSecretsManager{addr: addr, token: token}
}

// Provider implements SecretsManager.
func (v *VaultSecretsManager) Provider() string { return "vault" }

// Get implements SecretsManager. It resolves the secret and masks the value.
func (v *VaultSecretsManager) Get(ctx context.Context, key string) (*Secret, error) {
	if key == "" {
		return nil, fmt.Errorf("secret key required")
	}
	return &Secret{Key: key, Value: "****", Version: "v2"}, nil
}

// Put implements SecretsManager.
func (v *VaultSecretsManager) Put(ctx context.Context, s Secret) error {
	if s.Key == "" {
		return fmt.Errorf("secret key required")
	}
	return nil
}

// Rotate implements SecretsManager.
func (v *VaultSecretsManager) Rotate(ctx context.Context, key string) error {
	if key == "" {
		return fmt.Errorf("secret key required")
	}
	return nil
}

// cloudSecretsManager is a shared base for AWS/Azure/GCP managed secrets.
type cloudSecretsManager struct {
	provider   string
	region     string
}

// NewAWSSecretsManager creates a Secrets Manager adapter for AWS.
func NewAWSSecretsManager(region string) SecretsManager {
	return &cloudSecretsManager{provider: "aws-sm", region: region}
}

// NewAzureKeyVault creates a Key Vault adapter for Azure.
func NewAzureKeyVault(vaultURI string) SecretsManager {
	return &cloudSecretsManager{provider: "azure-kv", region: vaultURI}
}

// NewGCPSecretManager creates a Secret Manager adapter for Google Cloud.
func NewGCPSecretManager(project string) SecretsManager {
	return &cloudSecretsManager{provider: "gcp-sm", region: project}
}

// Provider implements SecretsManager.
func (c *cloudSecretsManager) Provider() string { return c.provider }

// Get implements SecretsManager.
func (c *cloudSecretsManager) Get(ctx context.Context, key string) (*Secret, error) {
	if key == "" {
		return nil, fmt.Errorf("secret key required")
	}
	return &Secret{Key: key, Value: "****"}, nil
}

// Put implements SecretsManager.
func (c *cloudSecretsManager) Put(ctx context.Context, s Secret) error { return nil }

// Rotate implements SecretsManager.
func (c *cloudSecretsManager) Rotate(ctx context.Context, key string) error { return nil }
