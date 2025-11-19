"use client";
import { useEffect, useState } from "react";
import BackButton from "../components/BackButton";
import { useRouter } from "next/navigation";
import { useAuth } from "../contexts/AuthContext";

const SignupPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [message, setMessage] = useState("");
	const { isAuthenticated, postSignupData } = useAuth();
	const router = useRouter();

	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (password.length < 6) {
			setMessage("Password must be at least 6 characters");
		} else if (password !== confirmPassword) {
			setMessage("Passwords do not match");
		} else if (!/\S+@\S+\.\S+/.test(email)) {
			setMessage("Enter a valid email");
		} else {
			postSignupData(email, password);
			router.replace("/onboarding");
		}
	}

	return (
		<section className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-4">
			<div className="w-full max-w-md p-6 bg-white rounded shadow">
				<BackButton />

				<h1 className="text-3xl font-bold text-blue-800 mb-2 mt-4">
					Hello Stranger
				</h1>
				<p className="text-gray-600 mb-6">
					{message || "Signup for an account"}
				</p>

				<form onSubmit={handleSubmit} className="flex flex-col gap-4">
					<div className="flex flex-col">
						<label htmlFor="email" className="mb-1 font-medium text-gray-700">
							Email
						</label>
						<input
							type="email"
							id="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder="you@example.com"
							required
							className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div className="flex flex-col">
						<label
							htmlFor="password"
							className="mb-1 font-medium text-gray-700"
						>
							Password
						</label>
						<input
							type="password"
							id="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="••••••••"
							required
							className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div className="flex flex-col">
						<label
							htmlFor="confirm-password"
							className="mb-1 font-medium text-gray-700"
						>
							Confirm Password
						</label>
						<input
							type="password"
							id="confirm-password"
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							placeholder="••••••••"
							required
							className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<button
						type="submit"
						className="mt-4 px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition"
					>
						Sign Up
					</button>
				</form>
			</div>
		</section>
	);
};

export default SignupPage;
