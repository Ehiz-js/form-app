import Link from "next/link";

const LandingPage = () => {
	return (
		<div>
			<h1>Welcome to the Form App!</h1>
			<Link href="/login">
				<button>Login</button>
			</Link>
			<Link href="/signup">
				<button>Signup</button>
			</Link>
		</div>
	);
};

export default LandingPage;
