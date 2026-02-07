import Fastify from "fastify";
import { healthRoutes } from "./routes/health.js";
import { authRoutes } from "./routes/auth.js";

export function buildApp() {
  const app = Fastify({ logger: true });
  app.register(healthRoutes);
  app.register(authRoutes);
  return app;
}
