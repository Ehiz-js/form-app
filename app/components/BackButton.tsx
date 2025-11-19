"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
	const router = useRouter();

	return (
		<button
			onClick={() => router.back()}
			className="text-xl p-2 hover:bg-gray-100 rounded"
			aria-label="Go back"
		>
			&#8592;
		</button>
	);
}
