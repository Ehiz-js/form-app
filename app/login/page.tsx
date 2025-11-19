import Link from "next/link";
import BackButton from "../components/BackButton";

const LoginPage = () => {
	return (
		<section>
			<h1>Welcome Back</h1>
			<p>Login to your account</p>
			<BackButton />
			<form>
				<label htmlFor="email">Email</label>
				<input type="email" id="email" placeholder="you@example.com" />
				<label htmlFor="password">Password</label>
				<input type="password" id="password" placeholder="••••••••" />
				<Link href="/forgot-password">Forgot Password?</Link>
				<button type="submit">Login</button>
			</form>
		</section>
	);
};

export default LoginPage;
