package main

import (
	"fmt"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"syscall"

	"github.com/ai-gos/security-runtime/internal/api"
	"github.com/ai-gos/security-runtime/internal/db"
	"google.golang.org/grpc"
	"google.golang.org/grpc/reflection"
)

func main() {
	grpcPort := getEnv("SECURITY_GRPC_PORT", "50055")
	restPort := getEnv("SECURITY_REST_PORT", "8084")

	store := db.NewMemoryStore()
	store.Seed()

	grpcServer := grpc.NewServer()
	api.RegisterSecurityServer(grpcServer, store)
	reflection.Register(grpcServer)

	grpcListener, _ := net.Listen("tcp", fmt.Sprintf("0.0.0.0:%s", grpcPort))
	go func() { log.Printf("security-runtime gRPC on :%s", grpcPort); grpcServer.Serve(grpcListener) }()

	restHandler := api.NewRestHandler(store)
	mux := http.NewServeMux()
	restHandler.Register(mux)
	go func() { log.Printf("security-runtime REST on :%s", restPort); http.ListenAndServe(fmt.Sprintf("0.0.0.0:%s", restPort), mux) }()

	log.Println("security-runtime started")
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit
	grpcServer.GracefulStop()
}

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" { return v }
	return fallback
}
