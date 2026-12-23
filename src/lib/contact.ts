import { contact } from "@/content/site";

export type ContactField = "name" | "phone" | "email" | "reason" | "message";

export function validateContact(raw: Record<string, unknown>) {
  const text = (key: string) => (typeof raw[key] === "string" ? (raw[key] as string).trim() : "");
  const entry = { name: text("name"), phone: text("phone"), email: text("email"), reason: text("reason"), message: text("message") };
  const errors: Partial<Record<ContactField, string>> = {};
  if (entry.name.length < 2 || entry.name.length > 100) errors.name = "Enter your name.";
  const digits = entry.phone.replace(/\D/g, "").length;
  if (!/^[+\d\s().-]+$/.test(entry.phone) || digits < 7 || digits > 15) errors.phone = "Enter a phone number, for example 0803 123 4567.";
  if (entry.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(entry.email)) errors.email = "Enter an email address, for example amaka@example.com.";
  if (!contact.reasons.includes(entry.reason)) errors.reason = "Choose a reason.";
  if (entry.message.length < 10) errors.message = "Tell us a little more, at least 10 characters.";
  else if (entry.message.length > 4000) errors.message = "Shorten your message to 4,000 characters.";
  return { entry: Object.keys(errors).length ? null : entry, errors };
}
