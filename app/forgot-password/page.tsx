import BackButton from "../components/BackButton";

const ForgotPasswordPage = () => {
	return (
		<section>
			<h1>Oof, what a blunder!</h1>
			<p>Reset your password</p>
			<BackButton />
			<form>
				<label htmlFor="email">Email</label>
				<input type="email" id="email" placeholder="you@example.com" />
				<label htmlFor="OTP-code">Enter OTP</label>
				<input type="number" inputMode="numeric" id="OTP-code" />
				<button type="button">Request OTP</button>
				<label htmlFor="password">Password</label>
				<input type="password" id="password" placeholder="••••••••" />
				<label htmlFor="confirm-password">Confirm Password</label>
				<input type="password" id="confirm-password" placeholder="••••••••" />
				<button type="submit">Login</button>
			</form>
		</section>
	);
};

export default ForgotPasswordPage;
