package db

import (
	"context"
	"fmt"
	"log"
	"os"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	pb "github.com/ai-gos/protos/ai-gos/v1"
)

type PostgresStore struct {
	pool *pgxpool.Pool
}

func NewPostgresStore() *PostgresStore {
	dsn := os.Getenv("DATABASE_URL")
	if dsn == "" {
		dsn = "postgres://aigos:aigos_dev@localhost:5432/ai_gos?sslmode=disable"
	}

	pool, err := pgxpool.New(context.Background(), dsn)
	if err != nil {
		log.Printf("PostgreSQL connection failed, falling back to memory store: %v", err)
		return nil
	}

	// Verify connection
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	if err := pool.Ping(ctx); err != nil {
		log.Printf("PostgreSQL ping failed, falling back to memory store: %v", err)
		pool.Close()
		return nil
	}

	log.Println("Connected to PostgreSQL")
	return &PostgresStore{pool: pool}
}

func (s *PostgresStore) ListAssets(assetType, department, status, search string) ([]*pb.AIAsset, int) {
	ctx := context.Background()
	query := `SELECT id, name, type, description, owner, department, risk_score, trust_score,
		compliance_score, status, version, model_type, monthly_cost, tokens_used, requests_count,
		to_char(created_at, 'YYYY-MM-DD"T"HH24:MI:SS"Z"'), to_char(coalesce(last_active, created_at), 'YYYY-MM-DD"T"HH24:MI:SS"Z"')
		FROM ai_assets WHERE 1=1`
	args := []interface{}{}
	argIdx := 1

	if assetType != "" { query += fmt.Sprintf(" AND type=$%d", argIdx); args = append(args, assetType); argIdx++ }
	if department != "" { query += fmt.Sprintf(" AND department=$%d", argIdx); args = append(args, department); argIdx++ }
	if status != "" { query += fmt.Sprintf(" AND status=$%d", argIdx); args = append(args, status); argIdx++ }
	if search != "" { query += fmt.Sprintf(" AND name ILIKE $%d", argIdx); args = append(args, "%"+search+"%"); argIdx++ }

	rows, err := s.pool.Query(ctx, query, args...)
	if err != nil {
		log.Printf("Query error: %v", err)
		return nil, 0
	}
	defer rows.Close()

	var assets []*pb.AIAsset
	for rows.Next() {
		a := &pb.AIAsset{}
		err := rows.Scan(&a.Id, &a.Name, &a.Type, &a.Description, &a.Owner, &a.Department,
			&a.RiskScore, &a.TrustScore, &a.ComplianceScore, &a.Status, &a.Version, &a.ModelType,
			&a.MonthlyCost, &a.TokensUsed, &a.RequestsCount, &a.CreatedAt, &a.LastActive)
		if err != nil {
			log.Printf("Scan error: %v", err)
			continue
		}
		assets = append(assets, a)
	}
	return assets, len(assets)
}

func (s *PostgresStore) GetAsset(id string) (*pb.AIAsset, bool) {
	ctx := context.Background()
	a := &pb.AIAsset{}
	err := s.pool.QueryRow(ctx,
		`SELECT id, name, type, description, owner, department, risk_score, trust_score,
		compliance_score, status, version, model_type, monthly_cost, tokens_used, requests_count,
		to_char(created_at, 'YYYY-MM-DD"T"HH24:MI:SS"Z"'), to_char(coalesce(last_active, created_at), 'YYYY-MM-DD"T"HH24:MI:SS"Z"')
		FROM ai_assets WHERE id=$1`, id).
		Scan(&a.Id, &a.Name, &a.Type, &a.Description, &a.Owner, &a.Department,
			&a.RiskScore, &a.TrustScore, &a.ComplianceScore, &a.Status, &a.Version, &a.ModelType,
			&a.MonthlyCost, &a.TokensUsed, &a.RequestsCount, &a.CreatedAt, &a.LastActive)
	if err != nil {
		return nil, false
	}
	return a, true
}

func (s *PostgresStore) CreateAssetRaw(name, assetType, description, owner, department, modelType string) *pb.AIAsset {
	ctx := context.Background()
	a := &pb.AIAsset{}
	err := s.pool.QueryRow(ctx,
		`INSERT INTO ai_assets (name, type, description, owner, department, model_type)
		VALUES ($1, $2, $3, $4, $5, $6)
		RETURNING id, name, type, description, owner, department, risk_score, trust_score,
		compliance_score, status, version, model_type, monthly_cost, tokens_used, requests_count,
		to_char(created_at, 'YYYY-MM-DD"T"HH24:MI:SS"Z"'), to_char(coalesce(last_active, created_at), 'YYYY-MM-DD"T"HH24:MI:SS"Z"')`,
		name, assetType, description, owner, department, modelType).
		Scan(&a.Id, &a.Name, &a.Type, &a.Description, &a.Owner, &a.Department,
			&a.RiskScore, &a.TrustScore, &a.ComplianceScore, &a.Status, &a.Version, &a.ModelType,
			&a.MonthlyCost, &a.TokensUsed, &a.RequestsCount, &a.CreatedAt, &a.LastActive)
	if err != nil {
		log.Printf("Insert error: %v", err)
		return nil
	}
	return a
}

func (s *PostgresStore) GetStats() *pb.AssetStatsResponse {
	ctx := context.Background()
	stats := &pb.AssetStatsResponse{}
	err := s.pool.QueryRow(ctx,
		`SELECT COUNT(*) as total,
		COUNT(*) FILTER (WHERE status='active') as active,
		COALESCE(AVG(risk_score),0) as avg_risk,
		COALESCE(AVG(trust_score),0) as avg_trust,
		COALESCE(SUM(monthly_cost),0) as total_spend,
		7 as shadow_ai, 12 as total_agents, 8 as active_agents
		FROM ai_assets`).
		Scan(&stats.TotalAssets, &stats.ActiveAssets, &stats.AvgRiskScore,
			&stats.AvgTrustScore, &stats.TotalMonthlySpend,
			&stats.ShadowAiCount, &stats.TotalAgents, &stats.ActiveAgents)
	if err != nil {
		log.Printf("Stats error: %v", err)
		return &pb.AssetStatsResponse{}
	}
	return stats
}

func (s *PostgresStore) Close() {
	if s.pool != nil {
		s.pool.Close()
	}
}