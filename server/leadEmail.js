const apiKey = process.env.RESEND_API_KEY?.trim();
const from = process.env.LEAD_FROM_EMAIL?.trim();
const to = process.env.LEAD_TO_EMAIL?.trim();

export const leadEmailConfigured = Boolean(apiKey && from && to);

const labels = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  brand: "Brand / organization",
  service: "Services requested",
  publication: "Publication preference",
  message: "Message",
  budget: "Budget",
  website: "Website",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  facebook: "Facebook",
};

export async function sendLeadEmail(lead, receiptId) {
  const subject =
    lead.kind === "contact"
      ? "New EverNext contact enquiry"
      : "New EverNext Get Featured request";
  const details = Object.entries(labels)
    .filter(([key]) => lead[key])
    .map(([key, label]) => `${label}: ${lead[key]}`);
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `evernext-lead/${receiptId}`,
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      text: details.join("\n\n"),
      reply_to: lead.email,
    }),
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok)
    throw new Error(`Email API returned HTTP ${response.status}.`);
  const result = await response.json();
  if (!result.id) throw new Error("Email API did not return a receipt.");
}
