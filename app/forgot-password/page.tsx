"use client";
import BackButton from "../components/BackButton";
import { useRouter } from "next/navigation";

const ForgotPasswordPage = () => {
	const router = useRouter();
	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		router.replace("/login");
	}

	return (
		<section className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-4">
			<div className="w-full max-w-md p-6 bg-white rounded shadow">
				<BackButton />

				<h1 className="text-3xl font-bold text-blue-800 mb-2 mt-4">
					Oof, what a blunder!
				</h1>
				<p className="text-gray-600 mb-6">Reset your password</p>

				<form className="flex flex-col gap-4" onSubmit={handleSubmit}>
					<div className="flex flex-col">
						<label htmlFor="email" className="mb-1 font-medium text-gray-700">
							Email
						</label>
						<input
							type="email"
							id="email"
							placeholder="you@example.com"
							required
							className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div className="flex flex-col">
						<label
							htmlFor="OTP-code"
							className="mb-1 font-medium text-gray-700"
						>
							Enter OTP
						</label>
						<input
							type="number"
							inputMode="numeric"
							id="OTP-code"
							placeholder="123456"
							required
							className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<button
							type="button"
							className="mt-2 px-3 py-1 bg-blue-100 text-blue-700 font-medium rounded hover:bg-blue-200 transition"
						>
							Request OTP
						</button>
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
							placeholder="••••••••"
							required
							className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<button
						type="submit"
						className="mt-4 px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition"
					>
						Reset Password
					</button>
				</form>
			</div>
		</section>
	);
};

export default ForgotPasswordPage;
