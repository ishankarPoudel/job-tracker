import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { User } from "@/db/entities/user";
import { readSession } from "./session";

export type CurrentUser = { id: string; email: string };

export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const session = await readSession();
  if (!session) return null;

  const db = await getDb();
  const user = await db.getRepository(User).findOne({
    where: { id: session.userId },
  });

  return user ? { id: user.id, email: user.email } : null;
});

export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}