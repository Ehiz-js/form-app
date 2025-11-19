import BackButton from "../components/BackButton";

const SignupPage = () => {
	return (
		<section>
			<h1>Hello Stranger</h1>
			<p>Signup for an account</p>
			<BackButton />
			<form>
				<label htmlFor="name">Name</label>
				<input type="text" id="name" />
				<label htmlFor="email">Email</label>
				<input type="email" id="email" placeholder="you@example.com" />
				<label htmlFor="password">Password</label>
				<input type="password" id="password" placeholder="••••••••" />
				<label htmlFor="confirm-password">Confirm Password</label>
				<input type="password" id="confirm-password" placeholder="••••••••" />
				<button type="submit">Login</button>
			</form>
		</section>
	);
};

export default SignupPage;
