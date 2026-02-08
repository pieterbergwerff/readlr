// import libs
import Fastify from "fastify";

// import local
import { healthRoutes } from "./routes/health.js";
import { authRoutes } from "./routes/auth.js";

export const buildApp = () => {
  const app = Fastify({ logger: true });
  app.register(healthRoutes);
  app.register(authRoutes);
  return app;
};
