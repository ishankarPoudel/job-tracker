"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "@/actions/auth.actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={state?.values?.email}
          aria-describedby="email-error"
          className="mt-1 w-full rounded border px-3 py-2"
        />
        <p id="email-error" aria-live="polite" className="text-sm text-red-600">
          {state?.errors?.email?.[0]}
        </p>
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          aria-describedby="password-error"
          className="mt-1 w-full rounded border px-3 py-2"
        />
        <p id="password-error" aria-live="polite" className="text-sm text-red-600">
          {state?.errors?.password?.[0]}
        </p>
      </div>

      <p id="form-error" aria-live="polite" className="text-sm text-red-600">
        {state?.errors?.form?.[0]}
      </p>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded bg-black px-3 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Logging in..." : "Log in"}
      </button>

      <p className="text-sm">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="underline">
          Sign up
        </Link>
      </p>
    </form>
  );
}