"use client";

import Link from "next/link";
import BackButton from "../components/BackButton";
import { useAuth } from "../contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [message, setMessage] = useState("");
	const { isAuthenticated, login } = useAuth();
	const router = useRouter();

	//auto login
	useEffect(() => {
		if (isAuthenticated) {
			setMessage(`Login successful! Welcome back!`);
			setEmail("");
			setPassword("");
			const delay = setTimeout(() => {
				router.replace("/");
			}, 1000);

			return () => clearTimeout(delay);
		}
	}, [isAuthenticated]);

	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (password.length < 6) {
			setMessage("Password must be at least 6 characters");
		} else if (!/\S+@\S+\.\S+/.test(email)) {
			setMessage("Enter a valid email");
		} else {
			const successMessage = login(email, password);
			setMessage(successMessage);
		}
	}

	return (
		<section className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-4">
			<div className="w-full max-w-md p-6 bg-white rounded shadow">
				<BackButton />

				<h1 className="text-3xl font-bold text-blue-800 mb-2 mt-4">
					Welcome Back
				</h1>
				<p className="text-gray-600 mb-6">
					{message || "Login to your account"}
				</p>

				<form className="flex flex-col gap-4" onSubmit={handleSubmit}>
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
							className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
							required
						/>
					</div>

					<div className="flex flex-col">
						<label
							htmlFor="password"
							className="mb-1 font-medium text-gray-700"
						>
							Password <span className="text-xs">(6 characters minimum)</span>
						</label>
						<input
							type="password"
							id="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="••••••••"
							className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
							required
						/>
					</div>

					<div className="text-right">
						<Link
							href="/forgot-password"
							className="text-blue-600 hover:underline text-sm"
						>
							Forgot Password?
						</Link>
					</div>

					<button
						type="submit"
						className="mt-4 px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition"
					>
						Login
					</button>
				</form>
			</div>
		</section>
	);
};

export default LoginPage;
