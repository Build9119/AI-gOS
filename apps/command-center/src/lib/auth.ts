import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import Credentials from "next-auth/providers/credentials";
import type { Provider } from "next-auth/providers";

const protectedRoutes = [
  "/dashboard", "/assets", "/agents", "/policies", "/risks", "/compliance",
  "/security", "/copilot", "/optimize", "/governance", "/audit", "/trust",
  "/identity", "/discovery", "/inventory", "/registry", "/marketplace",
  "/cost", "/observability", "/workflows", "/prompts", "/model-runtime",
  "/lifecycle", "/human-oversight", "/firewall", "/prompt-shield", "/dlp",
  "/model-router", "/task-automation", "/events", "/analytics", "/quality",
  "/roi", "/agent-catalog", "/model-catalog",
];

const providers: Provider[] = [
  Credentials({
    name: "Dev Login",
    credentials: {
      email: { label: "Email", type: "email", value: "admin@ai-gos.io" },
    },
    async authorize(credentials) {
      if (credentials?.email === "admin@ai-gos.io") {
        return { id: "1", name: "Executive", email: "admin@ai-gos.io", image: "" };
      }
      return null;
    },
  }),
];

if (process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET) {
  providers.push(GitHub as Provider);
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers,
  pages: { signIn: "/auth/signin", error: "/auth/error" },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isProtected = protectedRoutes.some(p => nextUrl.pathname.startsWith(p));
      if (isProtected && !isLoggedIn) return false;
      return true;
    },
    session({ session, token }) {
      if (token.sub && session.user) session.user.id = token.sub;
      return session;
    },
  },
});
