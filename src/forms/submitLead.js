export async function submitLead(lead) {
  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    const result = await response.json();
    if (response.ok)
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
