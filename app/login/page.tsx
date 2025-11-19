"use client";

import Link from "next/link";
import BackButton from "../components/BackButton";

const LoginPage = () => {
	return (
		<section className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-4">
			<div className="w-full max-w-md p-6 bg-white rounded shadow">
				<BackButton />

				<h1 className="text-3xl font-bold text-blue-800 mb-2 mt-4">
					Welcome Back
				</h1>
				<p className="text-gray-600 mb-6">Login to your account</p>

				<form className="flex flex-col gap-4">
					<div className="flex flex-col">
						<label htmlFor="email" className="mb-1 font-medium text-gray-700">
							Email
						</label>
						<input
							type="email"
							id="email"
							placeholder="you@example.com"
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
							placeholder="••••••••"
							className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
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
