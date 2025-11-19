import Link from "next/link";

const LandingPage = () => {
	return (
		<div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-4">
			<h1 className="text-4xl font-bold text-blue-800 mb-8 text-center">
				Welcome to the Form App!
			</h1>

			<div className="flex gap-4">
				<Link href="/login">
					<button className="px-6 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition">
						Login
					</button>
				</Link>
				<Link href="/signup">
					<button className="px-6 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition">
						Signup
					</button>
				</Link>
			</div>
		</div>
	);
};

export default LandingPage;
