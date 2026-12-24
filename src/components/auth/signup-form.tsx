"use client";

import { useActionState } from "react";
import { signupAction } from "@/actions/auth.actions";

export function SignupForm() {
  const [state, formAction, pending] = useActionState(signupAction, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium">Email</label>
        <input
          id="email" name="email" type="email" required
          defaultValue={state?.values?.email}
          aria-describedby="email-error"
          className="mt-1 w-full rounded border px-3 py-2"
        />
        <p id="email-error" aria-live="polite" className="text-sm text-red-600">
          {state?.errors?.email?.[0]}
        </p>
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium">Password</label>
        <input
          id="password" name="password" type="password" required minLength={8}
          aria-describedby="password-error"
          className="mt-1 w-full rounded border px-3 py-2"
        />
        <p id="password-error" aria-live="polite" className="text-sm text-red-600">
          {state?.errors?.password?.[0]}
        </p>
      </div>

      <button type="submit" disabled={pending}
        className="w-full rounded bg-black px-3 py-2 text-white disabled:opacity-50">
        {pending ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}