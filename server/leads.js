import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const mongo = uri
  ? new MongoClient(uri, { serverSelectionTimeoutMS: 4000 })
  : null;
let connection;

export function readHealth(request, response) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.setHeader("Allow", "GET, HEAD");
    return response.status(405).json({ error: "Use GET to check the API." });
  }
  response.json({
    status: "ok",
    database: mongo ? "configured" : "unconfigured",
  });
}

export async function submitLead(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Use POST to submit a request." });
  }
  if (Number(request.headers["content-length"]) > 12 * 1024) {
    return response.status(413).json({ error: "The request is too large." });
  }
  let body;
  try {
    body = request.body ?? {};
  } catch {
    return response.status(400).json({ error: "Send a valid JSON request." });
  }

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
  } = body;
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
}

export function closeDatabase() {
  return mongo?.close();
}
