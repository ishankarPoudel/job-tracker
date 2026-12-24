import "server-only";
import { cookies } from "next/headers";
import { signSession, verifySession } from "./jwt";

export const SESSION_COOKIE = "session";
const SESSION_DAYS = 7;

export async function createSession(userId: string) {
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  const token = await signSession(userId, expiresAt);

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function readSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifySession(token);
}

export async function deleteSession() {
  (await cookies()).delete(SESSION_COOKIE);
}