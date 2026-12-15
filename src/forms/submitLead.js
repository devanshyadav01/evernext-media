import { useRef } from "react";

async function submitLead(payload, key) {
  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: payload,
    });
    const result = await response.json();
    if (response.ok && result.received === true)
      return { received: true, message: "Thank you. We’ll be in touch soon." };
    return {
      received: false,
      message:
        result.error || "Your request could not be sent. Please try again.",
    };
  } catch {
    return {
      received: false,
      message: "Your request could not be sent. Please try again.",
    };
  }
}

export function useLeadSender() {
  const attempt = useRef(null);

  return (lead) => {
    const payload = JSON.stringify(lead);
    if (attempt.current?.payload !== payload) {
      attempt.current = { payload, key: crypto.randomUUID() };
    }
    return submitLead(payload, attempt.current.key);
  };
}
