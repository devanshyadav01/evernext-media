import express from "express";
import { MongoClient } from "mongodb";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const production = !process.argv.includes("--dev");
const port = Number(process.env.PORT || (production ? 4317 : 5317));
const app = express();
const uri = process.env.MONGODB_URI;
const mongo = uri
  ? new MongoClient(uri, { serverSelectionTimeoutMS: 4000 })
  : null;
let connection;
let vite;

app.disable("x-powered-by");
app.use(express.json({ limit: "12kb" }));

app.get("/api/health", async (_request, response) => {
  response.json({
    status: "ok",
    database: mongo ? "configured" : "unconfigured",
  });
});

app.post("/api/leads", async (request, response) => {
  const {
    kind,
    name,
    email,
    phone,
    brand,
    service,
    publication,
    message,
    budget,
    website,
    instagram,
    linkedin,
    facebook,
  } = request.body ?? {};
  const supported = ["contact", "brand", "individual"].includes(kind);
  const fields = {
    name,
    email,
    phone,
    brand,
    service,
    publication,
    message,
    budget,
    website,
    instagram,
    linkedin,
    facebook,
  };
  const validFields = Object.values(fields).every(
    (value) =>
      value == null || (typeof value === "string" && value.length <= 2000),
  );
  if (
    !supported ||
    !validFields ||
    !name?.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "") ||
    (kind === "contact" && (!brand?.trim() || !phone?.trim()))
  ) {
    return response
      .status(400)
      .json({ error: "Review the required fields and try again." });
  }
  if (!mongo) {
    return response
      .status(503)
      .json({ error: "Submission storage is unavailable in this preview." });
  }
  try {
    connection ??= mongo.connect().catch((error) => {
      connection = undefined;
      throw error;
    });
    const client = await connection;
    const lead = { kind, createdAt: new Date() };
    for (const [key, value] of Object.entries(fields)) {
      if (value?.trim()) lead[key] = value.trim();
    }
    await client
      .db(process.env.MONGODB_DATABASE || "evernext")
      .collection("leads")
      .insertOne(lead);
    response.status(201).json({ received: true });
  } catch {
    response
      .status(503)
      .json({ error: "Submission storage is unavailable. Try again later." });
  }
});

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
  await mongo?.close();
  http.close();
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
