import type { FastifyInstance } from "fastify";

import { createClient, getClients } from "./store";
import type { CreateClientPayload } from "./types";

const requiredFields: Array<keyof CreateClientPayload> = [
  "firstName",
  "surname",
  "telephone",
  "email",
  "dob",
  "gender",
  "clientNote",
  "marketingConsent",
];

const allowedGenders = ["male", "female", "non-binary", "prefer-not-to-say"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function validateClientPayload(body: unknown): CreateClientPayload | string {
  if (!isRecord(body)) {
    return "Request body must be an object.";
  }

  for (const field of requiredFields) {
    if (!(field in body)) {
      return `Missing required field: ${field}.`;
    }
  }

  if (!allowedGenders.includes(String(body.gender))) {
    return "Gender must be one of: male, female, non-binary, prefer-not-to-say.";
  }

  return {
    firstName: String(body.firstName),
    surname: String(body.surname),
    telephone: String(body.telephone),
    email: String(body.email),
    dob: String(body.dob),
    gender: body.gender as CreateClientPayload["gender"],
    clientNote: String(body.clientNote),
    marketingConsent: Boolean(body.marketingConsent),
  };
}

export async function registerRoutes(app: FastifyInstance) {
  app.get("/clients", async () => getClients());

  app.post("/clients", async (request, reply) => {
    const validationResult = validateClientPayload(request.body);

    if (typeof validationResult === "string") {
      return reply.code(400).send({
        error: "Bad request",
        message: validationResult,
      });
    }

    return reply.code(201).send(createClient(validationResult));
  });
}
