import { requireUser } from "@/lib/auth";

export default async function ApplicationsPage() {
  const user = await requireUser();
  return <p className="p-6">Logged in as {user.email}</p>;
}