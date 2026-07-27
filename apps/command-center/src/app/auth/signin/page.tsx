"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Github, LogIn, Shield } from "lucide-react";

export default function SignInPage() {
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (provider: string) => {
    setLoading(true);
    if (provider === "credentials") {
      await signIn("credentials", { email: "admin@ai-gos.io", callbackUrl: "/dashboard" });
    } else {
      await signIn(provider, { callbackUrl: "/dashboard" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-electric/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-neon-purple/5 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <Card className="w-full max-w-md relative z-10">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-electric to-neon-purple flex items-center justify-center">
              <span className="text-white font-bold text-2xl">G</span>
            </div>
          </div>
          <CardTitle className="text-2xl">Welcome to AI-GOS</CardTitle>
          <CardDescription>Sign in to the AI Governance Operating System</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Dev Login */}
          <Button
            variant="default"
            size="lg"
            className="w-full gap-3"
            disabled={loading}
            onClick={() => handleSignIn("credentials")}
          >
            <LogIn className="w-5 h-5" />
            Continue as Admin (Dev)
          </Button>

          {/* GitHub */}
          <Button
            variant="outline"
            size="lg"
            className="w-full gap-3"
            disabled={loading}
            onClick={() => handleSignIn("github")}
          >
            <Github className="w-5 h-5" />
            Continue with GitHub
          </Button>

          <p className="text-xs text-center text-muted-foreground pt-2">
            By signing in, you agree to the AI-GOS terms of service.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
