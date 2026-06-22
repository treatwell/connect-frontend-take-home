import type { FastifyPluginAsync } from "fastify";

const minimumDelayMs = 400;
const maximumDelayMs = 1200;
const errorProbability = 0.15;

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function shouldInject(requestMethod: string, requestUrl: string) {
  const path = requestUrl.split("?")[0];

  return path === "/clients" && (requestMethod === "GET" || requestMethod === "POST");
}

export const latencyAndErrorInjectionPlugin: FastifyPluginAsync = async (app) => {
  app.addHook("preHandler", async (request, reply) => {
    if (!shouldInject(request.method, request.url)) {
      return;
    }

    const delayMs =
      Math.floor(Math.random() * (maximumDelayMs - minimumDelayMs + 1)) + minimumDelayMs;

    await delay(delayMs);

    if (Math.random() < errorProbability) {
      return reply.code(500).send({
        error: "Internal server error",
        message: "Something went wrong. Please try again.",
      });
    }
  });
};
