package main

import (
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"syscall"

	"github.com/ai-gos/inventory-service/internal/api"
	"github.com/ai-gos/inventory-service/internal/db"
	"google.golang.org/grpc"
	"google.golang.org/grpc/reflection"
)

const (
	defaultGrpcPort = "50051"
	defaultRestPort = "8080"
)

func main() {
	grpcPort := os.Getenv("INVENTORY_GRPC_PORT")
	if grpcPort == "" {
		grpcPort = defaultGrpcPort
	}
	restPort := os.Getenv("INVENTORY_REST_PORT")
	if restPort == "" {
		restPort = defaultRestPort
	}

	store := db.NewMemoryStore()
	store.Seed()

	// gRPC server
	grpcServer := grpc.NewServer()
	api.RegisterInventoryServer(grpcServer, store)
	reflection.Register(grpcServer)

	grpcAddr := fmt.Sprintf("0.0.0.0:%s", grpcPort)
	grpcListener, err := net.Listen("tcp", grpcAddr)
	if err != nil {
		log.Fatalf("Failed to listen gRPC: %v", err)
	}

	go func() {
		log.Printf("gRPC server on %s", grpcAddr)
		if err := grpcServer.Serve(grpcListener); err != nil {
			log.Fatalf("gRPC failed: %v", err)
		}
	}()

	// REST server
	restHandler := api.NewRestHandler(store)
	mux := http.NewServeMux()
	restHandler.Register(mux)

	restAddr := fmt.Sprintf("0.0.0.0:%s", restPort)
	restServer := &http.Server{
		Addr:    restAddr,
		Handler: mux,
	}

	go func() {
		log.Printf("REST server on %s", restAddr)
		if err := restServer.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("REST failed: %v", err)
		}
	}()

	log.Println("inventory-service started")
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit
	log.Println("Shutting down...")
	grpcServer.GracefulStop()
	restServer.Close()
}
