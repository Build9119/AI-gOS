package api

import (
	"context"
	"fmt"
	"time"

	"github.com/ai-gos/connector-hub/internal/db"
	"github.com/ai-gos/integrations"
)

// ConnectorService defines the business logic interface for connector operations.
type ConnectorService struct {
	store    *db.MemoryStore
	registry *integrations.Registry
}

// NewConnectorService creates a new service backed by the given store.
func NewConnectorService(store *db.MemoryStore) *ConnectorService {
	return &ConnectorService{store: store, registry: integrations.NewRegistry()}
}

// ListConnectors returns all connectors in the store.
func (s *ConnectorService) ListConnectors() []db.Connector {
	return s.store.Connectors
}

// GetConnector returns a single connector by its ID.
func (s *ConnectorService) GetConnector(id string) (*db.Connector, error) {
	for _, c := range s.store.Connectors {
		if c.ID == id {
			return &c, nil
		}
	}
	return nil, fmt.Errorf("connector %q not found", id)
}

// ListDiscoveryResults returns discovery results, optionally filtered by source and/or asset type.
func (s *ConnectorService) ListDiscoveryResults(source, assetType string) []db.DiscoveryResult {
	var results []db.DiscoveryResult
	for _, d := range s.store.DiscoveryResults {
		if source != "" && d.Source != source {
			continue
		}
		if assetType != "" && d.AssetType != assetType {
			continue
		}
		results = append(results, d)
	}
	return results
}

// GetShadowAI returns all shadow AI findings.
func (s *ConnectorService) GetShadowAI() []db.ShadowAIFinding {
	return s.store.ShadowAI
}

// ListIntegrationCatalog returns the full enterprise integration registry.
func (s *ConnectorService) ListIntegrationCatalog() []integrations.Integration {
	return s.registry.All()
}

// IntegrationCatalogSummary returns per-category counts for dashboards.
func (s *ConnectorService) IntegrationCatalogSummary() map[string]int {
	return s.registry.Summary()
}

// ListIntegrationsByCategory filters the catalog by an ecosystem category.
func (s *ConnectorService) ListIntegrationsByCategory(c integrations.Category) []integrations.Integration {
	return s.registry.ByCategory(c)
}

// ListCertifiedIntegrations returns only production-ready integrations.
func (s *ConnectorService) ListCertifiedIntegrations() []integrations.Integration {
	return s.registry.Certified()
}

// RunScan simulates a scan for a given connector, updating its last scan timestamp and
// incrementing the assets found counter by a random amount.
func (s *ConnectorService) RunScan(ctx context.Context, connectorID string, scanTypes []string) (*db.Connector, error) {
	for i, c := range s.store.Connectors {
		if c.ID == connectorID {
			s.store.Connectors[i].LastScan = time.Now().UTC().Format(time.RFC3339)
			// Simulate discovering 1-5 new assets per scan.
			newAssets := int32((time.Now().UnixNano() % 5) + 1)
			s.store.Connectors[i].AssetsFound += newAssets
			if s.store.Connectors[i].Status == "disconnected" || s.store.Connectors[i].Status == "pending" {
				s.store.Connectors[i].Status = "connected"
			}
			result := s.store.Connectors[i]
			return &result, nil
		}
	}
	return nil, fmt.Errorf("connector %q not found", connectorID)
}