import { getCurrentUser } from "@/server/actions/getCurrentUser";
import { signOut } from "@/auth";

export default async function HomePage() {
  const user = await getCurrentUser();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold">Welcome to the Home Page</h1>
      <p className="mt-4 text-lg">
        {user ? `Hello, ${user.name}!` : "You are not logged in."}
      </p>

      <form
        action={async () => {
          "use server";

          await signOut({ redirectTo: "/login" });
        }}
      >
        <button type="submit">Sign out</button>
      </form>
    </div>
  );
}
