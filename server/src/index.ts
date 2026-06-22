import { buildApp } from "./app";

async function start() {
  const app = await buildApp();

  await app.listen({
    port: 3001,
  });

  console.log("Server running on http://localhost:3001");
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
