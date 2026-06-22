import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";

import type { Client, CreateClientPayload } from "./types";

const seedFilePath = path.resolve(process.cwd(), "src/data/clients.json");
const seedClients = JSON.parse(readFileSync(seedFilePath, "utf8")) as CreateClientPayload[];

const clients: Client[] = seedClients.map((client) => ({
  id: randomUUID(),
  ...client,
}));

export function getClients(): Client[] {
  return clients;
}

export function createClient(payload: CreateClientPayload): Client {
  const client = {
    id: randomUUID(),
    ...payload,
  };

  clients.push(client);

  return client;
}
