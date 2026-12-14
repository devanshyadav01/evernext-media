import express from "express";
import { fileURLToPath } from "node:url";
import { closeDatabase, readHealth, submitLead } from "./leads.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const production = !process.argv.includes("--dev");
const port = Number(process.env.PORT || (production ? 4317 : 5317));
const app = express();
let vite;

app.disable("x-powered-by");
app.use(express.json({ limit: "12kb" }));

app.get("/api/health", readHealth);
app.post("/api/leads", submitLead);

app.use("/api", (_request, response) =>
  response.status(404).json({ error: "Unknown endpoint." }),
);

if (production) {
  const dist = fileURLToPath(new URL("../dist/", import.meta.url));
  app.use(express.static(dist, { redirect: false }));
  app.get("/{*route}", (_request, response) =>
    response.sendFile("index.html", { root: dist }),
  );
} else {
  const { createServer } = await import("vite");
  vite = await createServer({
    root,
    server: {
      middlewareMode: true,
      hmr: { host: "127.0.0.1", port: port + 1 },
    },
    appType: "spa",
  });
  app.use(vite.middlewares);
}

const http = app.listen(port, "127.0.0.1", () => {
  console.log(`EverNext Media is available at http://127.0.0.1:${port}`);
});

async function shutdown() {
  await vite?.close();
  await closeDatabase();
  http.close();
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
