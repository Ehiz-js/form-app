"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Spinner from "./components/Spinner";

const page = () => {
	const router = useRouter();
	let isLoggedIn;

	useEffect(() => {
		isLoggedIn = JSON.parse(localStorage.getItem("isLoggedIn") || "false");

		if (!isLoggedIn) {
			router.replace("/landing");
		}
	}, []);

	if (!isLoggedIn) return <Spinner />;

	return <div>Welcome to the Main App!</div>;
};

export default page;
