import cors from "@fastify/cors";
import Fastify from "fastify";

import { latencyAndErrorInjectionPlugin } from "./plugins";
import { registerRoutes } from "./routes";

interface BuildAppOptions {
  testMode?: boolean;
}

export async function buildApp(options: BuildAppOptions = {}) {
  const app = Fastify({
    logger: !options.testMode,
  });

  await app.register(cors, {
    origin: "http://localhost:5004",
  });

  if (!options.testMode) {
    await app.register(latencyAndErrorInjectionPlugin);
  }

  app.addHook("onResponse", async (request, reply) => {
    request.log.info(
      {
        method: request.method,
        path: request.url,
        statusCode: reply.statusCode,
      },
      "API request completed",
    );
  });

  await registerRoutes(app);

  return app;
}
