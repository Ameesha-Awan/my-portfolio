// Redirects /home to root (/) to avoid runtime error when visiting /home
import { redirect } from "next/navigation";

export default function HomeRedirect() {
	redirect("/");
}
