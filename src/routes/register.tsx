import { createFileRoute, Link } from "@tanstack/react-router";
import type React from "react";
import { useState } from "react";
import { useRegister } from "@/modules/auth/hooks/useRegister";

export const Route = createFileRoute("/register")({
	component: RouteComponent,
});

function RouteComponent() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const { mutate: submitRegister, isPending } = useRegister();

	function handleSubmitForm(event: React.FormEvent) {
		event.preventDefault();
		submitRegister({ email, password });
	}

	return (
		<div className="h-screen flex justify-center items-center">
			<form className="w-[320px] p-4 space-y-6" onSubmit={handleSubmitForm}>
				<section className="text-center">
					<h3>Sign Up</h3>
					<p>Create account to continue</p>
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
						{isPending ? "Registering..." : "Register"}
					</button>
				</section>
				<section>
					<p>
						Have an account ? <Link to="/login">Login</Link>
					</p>
				</section>
			</form>
		</div>
	);
}
