"use server";

import { redirect } from "next/navigation";

import { createUser, EmailTakenError, verifyCredentials } from "@/services/user.service";
import { createSession, deleteSession } from "@/lib/session";
import { loginSchema, signupSchema } from "@/lib/schemas.ts/auth";

export type AuthFormState =
  | {
     errors?: { email?: string[]; password?: string[]; form?: string[] };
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

export async function loginAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "");

  const parsed = loginSchema.safeParse({ email, password: formData.get("password") });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors, values: { email } };
  }

  const user = await verifyCredentials(parsed.data.email, parsed.data.password);
  if (!user) {
    return { errors: { form: ["Invalid email or password"] }, values: { email } };
  }

  await createSession(user.id);
  redirect("/applications");
}

export async function logoutAction() {
  await deleteSession();
  redirect("/login");
}