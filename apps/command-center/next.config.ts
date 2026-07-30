import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname, "../.."),
  async rewrites() {
    return [
      { source: "/api/v1/health", destination: "http://localhost:8080/api/v1/health" },
      { source: "/api/v1/stats", destination: "http://localhost:8080/api/v1/stats" },
      { source: "/api/v1/assets/:path*", destination: "http://localhost:8080/api/v1/assets/:path*" },
      { source: "/api/v1/discovery/:path*", destination: "http://localhost:8081/api/v1/discovery/:path*" },
      { source: "/api/v1/policies/:path*", destination: "http://localhost:8082/api/v1/policies/:path*" },
      { source: "/api/v1/audit/:path*", destination: "http://localhost:8083/api/v1/audit/:path*" },
      { source: "/api/v1/security/:path*", destination: "http://localhost:8084/api/v1/security/:path*" },
      { source: "/api/v1/agents/:path*", destination: "http://localhost:8085/api/v1/agents/:path*" },
      { source: "/api/v1/models/:path*", destination: "http://localhost:8086/api/v1/models/:path*" },
      { source: "/api/v1/workflows/:path*", destination: "http://localhost:8087/api/v1/workflows/:path*" },
      { source: "/api/v1/prompts/:path*", destination: "http://localhost:8088/api/v1/prompts/:path*" },
      { source: "/api/v1/connectors/:path*", destination: "http://localhost:8089/api/v1/connectors/:path*" },
      { source: "/api/v1/data/:path*", destination: "http://localhost:8090/api/v1/data/:path*" },
      { source: "/api/v1/identity/:path*", destination: "http://localhost:8091/api/v1/identity/:path*" },
      { source: "/api/v1/analytics/:path*", destination: "http://localhost:8092/api/v1/analytics/:path*" },
      { source: "/api/v1/marketplace/:path*", destination: "http://localhost:8093/api/v1/marketplace/:path*" },
      { source: "/api/v1/events/:path*", destination: "http://localhost:8094/api/v1/events/:path*" },
    ];
  },
};

export default nextConfig;
