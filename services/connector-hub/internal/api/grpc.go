package api

import (
	"context"
	"fmt"
	"time"

	"github.com/ai-gos/connector-hub/internal/db"
)

// ConnectorService defines the business logic interface for connector operations.
type ConnectorService struct {
	store *db.MemoryStore
}

// NewConnectorService creates a new service backed by the given store.
func NewConnectorService(store *db.MemoryStore) *ConnectorService {
	return &ConnectorService{store: store}
}

// ListConnectors returns all connectors in the store.
func (s *ConnectorService) ListConnectors() []db.Connector {
	return s.store.Connectors
}

// ListIntegrations returns all enterprise integrations.
func (s *ConnectorService) ListIntegrations() []db.Integration {
	return s.store.ListIntegrations()
}

// GetIntegration returns a single integration.
func (s *ConnectorService) GetIntegration(id string) (*db.Integration, error) {
	return s.store.GetIntegration(id)
}

// SaveIntegrationConfig saves partial integration configuration.
func (s *ConnectorService) SaveIntegrationConfig(id string, cfg map[string]interface{}) (*db.Integration, error) {
	return s.store.SaveIntegrationConfig(id, cfg)
}

// ConnectIntegration connects and syncs an integration.
func (s *ConnectorService) ConnectIntegration(id string) (*db.Integration, error) {
	return s.store.ConnectIntegration(id)
}

// DisconnectIntegration disconnects an integration.
func (s *ConnectorService) DisconnectIntegration(id string) (*db.Integration, error) {
	return s.store.DisconnectIntegration(id)
}

// SyncIntegration runs a sync on an integration.
func (s *ConnectorService) SyncIntegration(id string) (*db.Integration, error) {
	return s.store.SyncIntegration(id)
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