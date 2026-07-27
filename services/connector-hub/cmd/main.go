package main

import (
	"context"
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/ai-gos/connector-hub/internal/api"
	"github.com/ai-gos/connector-hub/internal/db"
	"google.golang.org/grpc"
	"google.golang.org/grpc/health"
	"google.golang.org/grpc/health/grpc_health_v1"
	"google.golang.org/grpc/reflection"
)

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}

func main() {
	restPort := getEnv("REST_PORT", "8089")
	grpcPort := getEnv("GRPC_PORT", "50060")

	store := db.NewMemoryStore()
	svc := api.NewConnectorService(store)
	handler := api.NewRESTHandler(svc)

	// --- REST server ---
	restMux := http.NewServeMux()
	handler.RegisterRoutes(restMux)

	restServer := &http.Server{
		Addr:         ":" + restPort,
		Handler:      restMux,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
		IdleTimeout:  60 * time.Second,
	}

	go func() {
		log.Printf("REST server listening on :%s", restPort)
		if err := restServer.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("REST server error: %v", err)
		}
	}()

	// --- gRPC server ---
	lis, err := net.Listen("tcp", ":"+grpcPort)
	if err != nil {
		log.Fatalf("failed to listen on gRPC port %s: %v", grpcPort, err)
	}

	grpcServer := grpc.NewServer()
	healthServer := health.NewServer()
	grpc_health_v1.RegisterHealthServer(grpcServer, healthServer)
	reflection.Register(grpcServer)

	// Mark the connector-hub service as serving.
	healthServer.SetServingStatus("connector-hub", grpc_health_v1.HealthCheckResponse_SERVING)

	go func() {
		log.Printf("gRPC server listening on :%s", grpcPort)
		if err := grpcServer.Serve(lis); err != nil {
			log.Fatalf("gRPC server error: %v", err)
		}
	}()

	fmt.Println("Connector Hub is running")
	fmt.Printf("  REST API : http://localhost:%s/api/v1/connectors\n", restPort)
	fmt.Printf("  gRPC     : localhost:%s\n", grpcPort)

	// --- Graceful shutdown ---
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	log.Println("Shutting down servers...")

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	grpcServer.GracefulStop()

	if err := restServer.Shutdown(ctx); err != nil {
		log.Fatalf("REST server forced shutdown: %v", err)
	}

	log.Println("Servers exited cleanly")
}