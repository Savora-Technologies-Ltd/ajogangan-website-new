/** Waitlist rules shared by the form and the server route, so both always agree. */
export const involvementOptions = [
  { value: "organiser", label: "I organise an Ajo group", inGroup: true },
  { value: "member", label: "I'm a member of an Ajo group", inGroup: true },
  { value: "both", label: "I'm both an organiser and a member", inGroup: true },
  { value: "interested", label: "I'm interested in joining an Ajo group", inGroup: false },
  { value: "never", label: "I've never participated in Ajo before", inGroup: false },
] as const;

export const groupSizes = ["2–10", "11–20", "21–50", "51–100", "Over 100"] as const;

export type WaitlistField = "name" | "phone" | "email" | "involvement" | "groupSize";
export type WaitlistEntry = {
  name: string;
  phone: string;
  email: string;
  involvement: string;
  groupSize: string | null;
};

export const needsGroupSize = (involvement: string) =>
  involvementOptions.some((o) => o.value === involvement && o.inGroup);

/** Returns the number as +234XXXXXXXXXX, or null if it is not a Nigerian mobile number. */
export function normalisePhone(input: string): string | null {
  const compact = input.replace(/[\s().-]/g, "");
  const match = /^(?:\+?234|00234)?0?([789][01]\d{8})$/.exec(compact);
  return match ? `+234${match[1]}` : null;
}

export function validateWaitlist(raw: Record<string, unknown>): {
  entry: WaitlistEntry | null;
  errors: Partial<Record<WaitlistField, string>>;
} {
  const text = (key: string) => (typeof raw[key] === "string" ? (raw[key] as string).trim() : "");
  const errors: Partial<Record<WaitlistField, string>> = {};
  const name = text("name");
  const phone = normalisePhone(text("phone"));
  const email = text("email");
  const involvement = text("involvement");
  const groupSize = text("groupSize");

  if (name.length < 2 || name.length > 100) errors.name = "Enter your name.";
  if (!phone) errors.phone = "Enter a Nigerian mobile number, for example 0803 123 4567.";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter an email address, for example amaka@example.com.";
  if (!involvementOptions.some((o) => o.value === involvement))
    errors.involvement = "Choose the option that fits you best.";
  const sized = needsGroupSize(involvement);
  if (sized && !groupSizes.some((s) => s === groupSize)) errors.groupSize = "Choose your group size.";

  if (Object.keys(errors).length || !phone) return { entry: null, errors };
  return { entry: { name, phone, email, involvement, groupSize: sized ? groupSize : null }, errors };
}
