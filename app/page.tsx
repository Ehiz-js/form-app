"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Spinner from "./components/Spinner";
import { useAuth } from "./contexts/AuthContext";

const page = () => {
	const router = useRouter();
	const { isAuthenticated, logout, user } = useAuth();

	useEffect(() => {
		if (!isAuthenticated) router.replace("/landing");
	}, [isAuthenticated]);

	function handleLogout() {
		logout();
	}

	if (!isAuthenticated) return <Spinner />;

	return (
		<div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 p-4">
			<div className="w-full max-w-lg bg-white rounded-lg shadow p-6">
				<h1 className="text-3xl font-bold text-blue-800 mb-4">
					Welcome, {user?.firstName}!
				</h1>

				<div className="space-y-2">
					<p>
						<span className="font-semibold text-gray-700">Email:</span>{" "}
						{user?.email}
					</p>
					<p>
						<span className="font-semibold text-gray-700">First Name:</span>{" "}
						{user?.firstName}
					</p>
					<p>
						<span className="font-semibold text-gray-700">Last Name:</span>{" "}
						{user?.lastName}
					</p>
					<p>
						<span className="font-semibold text-gray-700">Age:</span>{" "}
						{user?.age}
					</p>
					<p>
						<span className="font-semibold text-gray-700">Bio:</span>{" "}
						{user?.bio}
					</p>
				</div>

				<button
					onClick={handleLogout}
					className="mt-6 w-full py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition"
				>
					Logout
				</button>
			</div>
		</div>
	);
};

export default page;
