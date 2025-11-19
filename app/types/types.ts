export type AuthContextType = {
	user: { email: string; password: string } | null;
	isAuthenticated: boolean;
	login: (email: string, password: string) => string;
	signup: (email: string, password: string) => string;
	logout: () => void;
};

export type AuthState = {
	user: {
		email: string;
		password: string;
		firstName: string;
		lastName: string;
		age: number;
		bio: string;
	} | null;
	isAuthenticated: boolean;
};

export type AuthAction =
	| {
			type: "LOGIN";
			payload: {
				email: string;
				password: string;
				firstName: string;
				lastName: string;
				age: number;
				bio: string;
			};
	  }
	| { type: "LOGOUT" };
