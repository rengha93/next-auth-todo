import { auth } from "@/auth";
import { redirect } from "next/navigation";
import DashboardClient from "../components/DashboardClient";
import TodoList from "../components/TodoList";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <>
      <DashboardClient session={session} />
      <TodoList />
    </>
  );
}
