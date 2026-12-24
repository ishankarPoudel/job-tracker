import "server-only";
import bcrypt from "bcryptjs";
import { getDb } from "@/db";
import { User } from "@/db/entities/user";

export class EmailTakenError extends Error {}

function isUniqueViolation(e: unknown) {
  return (e as { driverError?: { code?: string } })?.driverError?.code === "23505";
}

export async function findUserByEmail(email: string) {
  const db = await getDb();
  return db.getRepository(User).findOneBy({ email });
}

export async function createUser(email: string, password: string) {
  if (await findUserByEmail(email)) throw new EmailTakenError();

  const db = await getDb();
  const repo = db.getRepository(User);
  const passwordHash = await bcrypt.hash(password, 12);

  try {
    return await repo.save(repo.create({ email, passwordHash }));
  } catch (e) {
    if (isUniqueViolation(e)) throw new EmailTakenError(); // two signups at the same moment
    throw e;
  }
}