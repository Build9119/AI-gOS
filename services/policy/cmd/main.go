package main

import (
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"syscall"

	"github.com/ai-gos/policy-service/internal/api"
	"github.com/ai-gos/policy-service/internal/db"
	"google.golang.org/grpc"
	"google.golang.org/grpc/reflection"
)

func main() {
	grpcPort := getEnv("POLICY_GRPC_PORT", "50053")
	restPort := getEnv("POLICY_REST_PORT", "8082")

	store := db.NewMemoryStore()
	store.Seed()

	grpcServer := grpc.NewServer()
	api.RegisterPolicyServer(grpcServer, store)
	reflection.Register(grpcServer)

	grpcListener, _ := net.Listen("tcp", fmt.Sprintf("0.0.0.0:%s", grpcPort))
	go func() { log.Printf("policy-service gRPC on :%s", grpcPort); grpcServer.Serve(grpcListener) }()

	restHandler := api.NewRestHandler(store)
	mux := http.NewServeMux()
	restHandler.Register(mux)
	go func() { log.Printf("policy-service REST on :%s", restPort); http.ListenAndServe(fmt.Sprintf("0.0.0.0:%s", restPort), mux) }()

	log.Println("policy-service started")
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit
	grpcServer.GracefulStop()
}

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" { return v }
	return fallback
}
