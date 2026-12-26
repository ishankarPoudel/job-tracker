import { logoutAction } from "@/actions/auth.actions";
import { requireUser } from "@/lib/auth";

export default async function ApplicationsPage() {
  const user = await requireUser();

  return (
    <div>
      <p>Logged in as {user.email}</p>
      <form action={logoutAction}>
        <button type="submit">Log out</button>
      </form>
    </div>
  );
}