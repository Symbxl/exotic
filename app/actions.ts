"use server";

export type QuoteState = {
  ok: boolean;
  message: string;
};

export async function submitQuote(
  _prev: QuoteState,
  formData: FormData
): Promise<QuoteState> {
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const car = String(formData.get("car") || "").trim();
  const pickup = String(formData.get("pickup") || "").trim();

  if (!name || !phone) {
    return { ok: false, message: "Please add your name and phone number." };
  }

  // TODO: wire to email/SMS provider (Resend, Twilio, etc.) before launch.
  console.log("[quote request]", { name, phone, car, pickup });

  return {
    ok: true,
    message: `Thanks ${name.split(" ")[0]} — we'll text you a quote shortly.`,
  };
}
