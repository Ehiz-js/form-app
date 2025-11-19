"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Spinner from "./components/Spinner";
import { useAuth } from "./contexts/AuthContext";

const page = () => {
	const router = useRouter();
	const { isAuthenticated } = useAuth();

	useEffect(() => {
		if (!isAuthenticated) router.replace("/landing");
	}, []);

	if (!isAuthenticated) return <Spinner />;

	return <div>Welcome to the Main App!</div>;
};

export default page;
