import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useLogin } from "@/modules/auth/hooks/useLogin";

export const Route = createFileRoute("/login")({
	component: RouteComponent,
});

function RouteComponent() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const { mutate: submitLogin, isPending } = useLogin();

	function handleSubmitForm(event: React.FormEvent) {
		event.preventDefault();
		submitLogin({ email, password });
	}
	return (
		<div className="h-screen flex justify-center items-center">
			<form className="w-[320px] p-4 space-y-6" onSubmit={handleSubmitForm}>
				<section className="text-center">
					<h3>Sign In</h3>
					<p>Login to continue</p>
				</section>
				<section className="space-y-2">
					<input
						type="email"
						placeholder="email@domain.com"
						onChange={(e) => setEmail(e.target.value)}
					/>
					<input
						type="password"
						placeholder="password"
						onChange={(e) => setPassword(e.target.value)}
					/>
					<button disabled={isPending} type="submit">
						{isPending ? "Logging in..." : "Login"}
					</button>
				</section>
				<section>
					<p>
						Don't have an account ? <Link to="/register">Signup</Link>
					</p>
				</section>
			</form>
		</div>
	);
}
