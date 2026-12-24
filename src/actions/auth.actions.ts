"use server";

import { redirect } from "next/navigation";

import { createUser, EmailTakenError } from "@/services/user.service";
import { createSession } from "@/lib/session";
import { signupSchema } from "@/lib/schemas.ts/auth";

export type AuthFormState =
  | {
      errors?: { email?: string[]; password?: string[] };
      values?: { email: string };
    }
  | undefined;

export async function signupAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "");

  const parsed = signupSchema.safeParse({
    email,
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors, values: { email } };
  }

  try {
    const user = await createUser(parsed.data.email, parsed.data.password);
    await createSession(user.id);
  } catch (e) {
    if (e instanceof EmailTakenError) {
      return { errors: { email: ["That email is already registered"] }, values: { email } };
    }
    throw e;
  }

  redirect("/applications");
}