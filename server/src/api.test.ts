import type { FastifyInstance } from "fastify";

import type { Client, CreateClientPayload } from "./types";

async function buildTestApp(): Promise<FastifyInstance> {
  jest.resetModules();

  const { buildApp } = await import("./app");
  const app = await buildApp({ testMode: true });

  await app.ready();

  return app;
}

function createPayload(overrides: Partial<CreateClientPayload> = {}): CreateClientPayload {
  return {
    firstName: "Maya",
    surname: "Reed",
    telephone: "07700 111222",
    email: "maya.reed@example.com",
    dob: "1991-06-18",
    gender: "female",
    clientNote: "Prefers Saturday appointments",
    marketingConsent: true,
    ...overrides,
  };
}

describe("clients API", () => {
  let app: FastifyInstance;

  afterEach(async () => {
    await app.close();
  });

  it("GET /clients returns 200 with an array of 25 clients on a clean server start", async () => {
    app = await buildTestApp();

    const response = await app.inject({
      method: "GET",
      url: "/clients",
    });
    const clients = response.json<Client[]>();

    expect(response.statusCode).toBe(200);
    expect(clients).toHaveLength(25);
  });

  it("POST /clients returns 201 with the created client and subsequent GET returns 26 clients", async () => {
    app = await buildTestApp();

    const createResponse = await app.inject({
      method: "POST",
      url: "/clients",
      payload: createPayload(),
    });
    const createdClient = createResponse.json<Client>();

    expect(createResponse.statusCode).toBe(201);
    expect(createdClient.id).toEqual(expect.any(String));
    expect(createdClient.firstName).toBe("Maya");

    const listResponse = await app.inject({
      method: "GET",
      url: "/clients",
    });

    expect(listResponse.json<Client[]>()).toHaveLength(26);
  });

  it("POST /clients returns 400 when required fields are missing", async () => {
    app = await buildTestApp();

    const response = await app.inject({
      method: "POST",
      url: "/clients",
      payload: {
        firstName: "Maya",
      },
    });

    expect(response.statusCode).toBe(400);
    expect(response.json()).toMatchObject({
      error: "Bad request",
    });
  });

  it("POST /clients returns 400 when gender is not one of the allowed values", async () => {
    app = await buildTestApp();

    const response = await app.inject({
      method: "POST",
      url: "/clients",
      payload: createPayload({
        gender: "unknown" as CreateClientPayload["gender"],
      }),
    });

    expect(response.statusCode).toBe(400);
    expect(response.json()).toMatchObject({
      error: "Bad request",
    });
  });
});
