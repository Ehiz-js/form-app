"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../contexts/AuthContext";

const initialFormData = {
	firstName: "",
	lastName: "",
	age: 0,
	bio: "",
};

export default function OnboardingPage() {
	const [step, setStep] = useState(1);
	const [message, setMessage] = useState("");
	const { isAuthenticated, getSignupData, createUser } = useAuth();

	const [formData, setFormData] = useState(initialFormData);
	const router = useRouter();
	useEffect(() => {
		if (isAuthenticated) {
			setMessage(`Signup successful! Welcome In!`);

			const delay = setTimeout(() => {
				router.replace("/");
			}, 1000);
			setFormData(initialFormData);

			return () => clearTimeout(delay);
		}
	}, [isAuthenticated]);

	const handleNext = () => {
		if (step < 3) setStep(step + 1);
	};

	const handleBack = () => {
		if (step > 1) {
			setStep(step - 1);
		} else {
			router.replace("/signup");
		}
	};

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	function handleSignup() {
		const { email, password } = getSignupData();
		const newUser = { ...formData, email, password };
		const returnMessage = createUser(newUser);
		setMessage(returnMessage);
	}

	return (
		<div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
			<div className="w-full max-w-md p-6 bg-white rounded shadow">
				<h2 className="text-2xl font-bold mb-3">
					Onboarding - Step {step} of 3
				</h2>
				<p className="text-gray-600 mb-6">
					{message || "Let's get you started"}
				</p>

				{step === 1 && (
					<div className="flex flex-col gap-4">
						<label>
							First Name
							<input
								type="text"
								name="firstName"
								value={formData.firstName}
								onChange={handleChange}
								className="mt-1 w-full px-3 py-2 border rounded"
								required
							/>
						</label>

						<label>
							Last Name
							<input
								type="text"
								name="lastName"
								value={formData.lastName}
								onChange={handleChange}
								className="mt-1 w-full px-3 py-2 border rounded"
								required
							/>
						</label>
					</div>
				)}

				{step === 2 && (
					<div className="flex flex-col gap-4">
						<label>
							Age
							<input
								type="number"
								name="age"
								value={formData.age}
								onChange={handleChange}
								className="mt-1 w-full px-3 py-2 border rounded"
								required
							/>
						</label>

						<label>
							Bio
							<textarea
								name="bio"
								value={formData.bio}
								onChange={handleChange}
								className="mt-1 w-full px-3 py-2 border rounded"
								rows={3}
							/>
						</label>
					</div>
				)}

				{step === 3 && (
					<div>
						<h3 className="font-semibold mb-4">Review Your Info:</h3>
						<p>
							<strong>First Name:</strong> {formData.firstName}
						</p>
						<p>
							<strong>Last Name:</strong> {formData.lastName}
						</p>
						<p>
							<strong>Age:</strong> {formData.age}
						</p>
						<p>
							<strong>Bio:</strong> {formData.bio || "-"}
						</p>
					</div>
				)}

				<div className="flex justify-between mt-6">
					<button
						onClick={handleBack}
						className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
					>
						Back
					</button>

					{step < 3 ? (
						<button
							onClick={handleNext}
							className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
						>
							Next
						</button>
					) : (
						<button
							onClick={handleSignup}
							className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
						>
							Finish
						</button>
					)}
				</div>
			</div>
		</div>
	);
}
