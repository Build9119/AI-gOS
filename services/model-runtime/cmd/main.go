package main

import (
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"syscall"

	"github.com/ai-gos/model-runtime/internal/api"
	"github.com/ai-gos/model-runtime/internal/db"
	"google.golang.org/grpc"
	"google.golang.org/grpc/reflection"
)

func main() {
	grpcPort := getEnv("MODEL_GRPC_PORT", "50057")
	restPort := getEnv("MODEL_REST_PORT", "8086")

	store := db.NewMemoryStore()
	store.Seed()

	grpcServer := grpc.NewServer()
	api.RegisterModelRuntimeServer(grpcServer, store)
	reflection.Register(grpcServer)

	grpcListener, err := net.Listen("tcp", fmt.Sprintf("0.0.0.0:%s", grpcPort))
	if err != nil {
		log.Fatalf("Failed to listen gRPC: %v", err)
	}
	go func() {
		log.Printf("model-runtime gRPC on :%s", grpcPort)
		if err := grpcServer.Serve(grpcListener); err != nil {
			log.Fatalf("gRPC serve error: %v", err)
		}
	}()

	restHandler := api.NewRestHandler(store)
	mux := http.NewServeMux()
	restHandler.Register(mux)
	go func() {
		log.Printf("model-runtime REST on :%s", restPort)
		if err := http.ListenAndServe(fmt.Sprintf("0.0.0.0:%s", restPort), mux); err != nil {
			log.Fatalf("REST serve error: %v", err)
		}
	}()

	log.Println("model-runtime started")
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit
	grpcServer.GracefulStop()
}

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
