"use client";

import { useRef } from "react";
import { useFormState } from "react-dom";
import { forgotPasswordAction } from "@/actions/auth";
import { initialActionState } from "@/lib/action-types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";
import { SubmitButton } from "@/components/ui/submit-button";
import { useFocusFirstError } from "@/components/ui/use-focus-first-error";

export function ForgotPasswordForm() {
  const [state, formAction] = useFormState(forgotPasswordAction, initialActionState);
  const formRef = useRef<HTMLFormElement>(null);
  useFocusFirstError(formRef, state);

  if (state.success) {
    return (
      <p role="status" className="rounded-md bg-success/10 px-3 py-2 text-sm text-success-text">
        {state.message}
      </p>
    );
  }

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1.5"
          placeholder="you@example.com"
          aria-invalid={state.fieldErrors?.email ? true : undefined}
          aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
        />
        <FieldError id="email-error" messages={state.fieldErrors?.email} />
      </div>
      <SubmitButton className="w-full" pendingText="Sending…">
        Send Reset Link
      </SubmitButton>
    </form>
  );
}
