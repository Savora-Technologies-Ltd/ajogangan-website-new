"use client";

import { useRef, useState } from "react";

type Validate<F extends string> = (raw: Record<string, unknown>) => { entry: object | null; errors: Partial<Record<F, string>> };

export const inputClass = "mt-1.5 block h-12 w-full rounded-xl border border-moss/60 bg-white px-4 text-base text-ink aria-invalid:border-2 aria-invalid:border-red-700";

/** Validation, focus on the first mistake, sending, and an honest saved / failed state. `order` is the visual field order. */
export function useForm<F extends string>(prefix: string, endpoint: string, order: readonly F[], validate: Validate<F>, onSaved?: (values: Record<string, unknown>) => void) {
  const form = useRef<HTMLFormElement>(null);
  const started = useRef(0);
  const [errors, setErrors] = useState<Partial<Record<F, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "saved">("idle");

  const showErrors = (found: Partial<Record<F, string>>) => {
    setErrors(found);
    const first = order.find((field) => found[field]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const onFocus = () => { started.current ||= Date.now(); };

  const onChange = (event: React.FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement;
    setErrors((current) => (name in current ? { ...current, [name]: undefined } : current));
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const { entry, errors: found } = validate(values);
    setStatus("idle");
    showErrors(found);
    if (!entry) return;

    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, elapsed: Date.now() - started.current }),
      });
      const result = await response.json();
      if (response.ok && result.saved === true) {
        onSaved?.(values);
        setStatus("saved");
        return;
      }
      if (result.errors) showErrors(result.errors);
    } catch {}
    setStatus("failed");
  }

  const field = (name: F) => ({
    id: `${prefix}-${name}`,
    name,
    required: true,
    className: inputClass,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${prefix}-${name}-error` : undefined,
  });

  return { status, errors, field, prefix, formProps: { ref: form, onSubmit, onChange, onFocus, noValidate: true } };
}
