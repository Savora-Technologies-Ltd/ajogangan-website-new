"use client";

import { useState } from "react";
import { waitlist } from "@/content/site";
import { track } from "@/lib/analytics";
import { groupSizes, involvementOptions, needsGroupSize, validateWaitlist, type WaitlistField } from "@/lib/waitlist";
import { Field, FormEnd, FormSaved } from "./form-parts";
import { useForm } from "./use-form";

const order: WaitlistField[] = ["name", "phone", "email", "involvement", "groupSize"];

export function WaitlistForm() {
  const [involvement, setInvolvement] = useState("");
  const { status, errors, field, formProps } = useForm("w", "/api/waitlist/", order, validateWaitlist, (values) => track("waitlist_submit", { involvement: String(values.involvement) }));

  if (status === "saved") return <FormSaved>{waitlist.success}</FormSaved>;
  return (
    <form {...formProps} className="mt-6 space-y-5">
      <Field id="w-name" label="Name" error={errors.name}><input {...field("name")} autoComplete="name" maxLength={100} /></Field>
      <Field id="w-phone" label="Phone number" error={errors.phone}><input {...field("phone")} type="tel" autoComplete="tel" placeholder="0803 123 4567" /></Field>
      <Field id="w-email" label="Email" error={errors.email}><input {...field("email")} type="email" autoComplete="email" /></Field>
      <Field id="w-involvement" label="How are you currently involved in Ajo?" error={errors.involvement}>
        <select {...field("involvement")} value={involvement} onChange={(event) => setInvolvement(event.target.value)}>
          <option value="" disabled>Choose one</option>
          {involvementOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </Field>
      {needsGroupSize(involvement) && (
        <Field id="w-groupSize" label="How many members are in your Ajo group?" error={errors.groupSize}>
          <select {...field("groupSize")} defaultValue="">
            <option value="" disabled>Choose one</option>
            {groupSizes.map((size) => <option key={size} value={size}>{size} members</option>)}
          </select>
        </Field>
      )}
      <FormEnd status={status} consent="By joining, you agree that we may contact you about AjoGangan and use your details as described in our" failure={waitlist.failure} label="Join the Waitlist" sending="Joining…" />
    </form>
  );
}
