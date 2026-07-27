package main

import (
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"syscall"

	"github.com/ai-gos/discovery-service/internal/api"
	"github.com/ai-gos/discovery-service/internal/db"
	"google.golang.org/grpc"
	"google.golang.org/grpc/reflection"
)

func main() {
	grpcPort := getEnv("DISCOVERY_GRPC_PORT", "50052")
	restPort := getEnv("DISCOVERY_REST_PORT", "8081")

	store := db.NewMemoryStore()
	store.Seed()

	// gRPC
	grpcServer := grpc.NewServer()
	api.RegisterDiscoveryServer(grpcServer, store)
	reflection.Register(grpcServer)

	grpcListener, err := net.Listen("tcp", fmt.Sprintf("0.0.0.0:%s", grpcPort))
	if err != nil {
		log.Fatalf("Failed to listen gRPC: %v", err)
	}
	go func() {
		log.Printf("discovery-service gRPC on :%s", grpcPort)
		grpcServer.Serve(grpcListener)
	}()

	// REST
	restHandler := api.NewRestHandler(store)
	mux := http.NewServeMux()
	restHandler.Register(mux)
	restServer := &http.Server{Addr: fmt.Sprintf("0.0.0.0:%s", restPort), Handler: mux}
	go func() {
		log.Printf("discovery-service REST on :%s", restPort)
		restServer.ListenAndServe()
	}()

	log.Println("discovery-service started")
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit
	grpcServer.GracefulStop()
	restServer.Close()
}

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
