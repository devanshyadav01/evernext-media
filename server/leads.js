import { createHash, randomUUID } from "node:crypto";
import { MongoClient } from "mongodb";
import { leadEmailConfigured, sendLeadEmail } from "./leadEmail.js";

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
    email: leadEmailConfigured ? "configured" : "unconfigured",
  });
}

export async function submitLead(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response
      .status(405)
      .json({ error: "Use POST to submit a request." });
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
  if (!mongo && !leadEmailConfigured) {
    return response
      .status(503)
      .json({
        error:
          "This form is temporarily unavailable. Your request was not sent. Please try again later.",
      });
  }

  const lead = { kind };
  for (const [key, value] of Object.entries(fields)) {
    if (value?.trim()) lead[key] = value.trim();
  }
  const idempotencyKey = request.headers["idempotency-key"];
  const receiptId =
    typeof idempotencyKey === "string" &&
    /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(idempotencyKey)
      ? createHash("sha256")
          .update(idempotencyKey)
          .update(JSON.stringify(lead))
          .digest("hex")
      : randomUUID();
  const deliveries = [];
  if (mongo) deliveries.push(["database", saveLead(lead, receiptId)]);
  if (leadEmailConfigured)
    deliveries.push(["email", sendLeadEmail(lead, receiptId)]);
  const results = await Promise.allSettled(
    deliveries.map(([, promise]) => promise),
  );
  results.forEach((result, index) => {
    if (result.status === "rejected") {
      console.warn(
        `Could not deliver an EverNext lead to the ${deliveries[index][0]} destination.`,
      );
    }
  });
  if (results.some((result) => result.status === "fulfilled")) {
    return response.status(201).json({ received: true });
  }
  return response.status(503).json({
    error:
      "We couldn't confirm your request. Your details are still here. Please try again.",
  });
}

async function saveLead(lead, receiptId) {
  connection ??= mongo.connect().catch((error) => {
    connection = undefined;
    throw error;
  });
  const client = await connection;
  const leads = client
    .db(process.env.MONGODB_DATABASE || "evernext")
    .collection("leads");
  try {
    await leads.updateOne(
      { _id: receiptId },
      { $setOnInsert: { ...lead, createdAt: new Date() } },
      { upsert: true },
    );
  } catch (error) {
    if (error.code !== 11000 || !(await leads.findOne({ _id: receiptId }))) {
      throw error;
    }
  }
}

export function closeDatabase() {
  return mongo?.close();
}
