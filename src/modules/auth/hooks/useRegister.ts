import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
//import { api } from "@/utils/api";

interface RegisterSchema {
	email: string;
	password: string;
}

export const useRegister = () => {
	return useMutation({
		mutationKey: [],
		mutationFn: async ({ email, password }: RegisterSchema) => {
			const res = await fetch("http://localhost:8000/auth/register", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ email, password })
			});
			const data = await res.json();
			return data

			// Jika pakai ky
			// const res = await api
			// 	.post("auth/register", {
			// 		json: { email, password },
			// 	})
			// 	.json();
			// return res;
		},
		onSettled: () => {
			toast.success("Regsitering Success, please login");
		},
	});
};
