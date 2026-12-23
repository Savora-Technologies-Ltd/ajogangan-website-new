"use client";

import { contact } from "@/content/site";
import { validateContact, type ContactField } from "@/lib/contact";
import { Field, FormEnd, FormSaved } from "./form-parts";
import { inputClass, useForm } from "./use-form";

const order: ContactField[] = ["name", "phone", "email", "reason", "message"];

export function ContactForm() {
  const { status, errors, field, formProps } = useForm("c", "/api/contact/", order, validateContact);
  if (status === "saved") return <FormSaved>{contact.success}</FormSaved>;
  return (
    <form {...formProps} className="space-y-5">
      <Field id="c-name" label="Name" error={errors.name}><input {...field("name")} autoComplete="name" maxLength={100} /></Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-phone" label="Phone number" error={errors.phone}><input {...field("phone")} type="tel" autoComplete="tel" /></Field>
        <Field id="c-email" label="Email" error={errors.email}><input {...field("email")} type="email" autoComplete="email" /></Field>
      </div>
      <Field id="c-reason" label="Reason for enquiry" error={errors.reason}>
        <select {...field("reason")} defaultValue="">
          <option value="" disabled>Choose one</option>
          {contact.reasons.map((reason) => <option key={reason}>{reason}</option>)}
        </select>
      </Field>
      <Field id="c-message" label="Message" error={errors.message}><textarea {...field("message")} rows={6} maxLength={4000} className={`${inputClass} h-auto py-3`} /></Field>
      <FormEnd status={status} consent="We use your details to reply to you, as described in our" failure={contact.failure} label="Send message" sending="Sending…" />
    </form>
  );
}
