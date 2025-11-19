export type User = {
	email: string;
	password: string;
	firstName: string;
	lastName: string;
	age: number;
	bio: string;
};
export type AuthContextType = {
	user: User | null;
	isAuthenticated: boolean;
	login: (email: string, password: string) => string;
	postSignupData: (email: string, password: string) => void;
	getSignupData: () => { email: string; password: string };
	createUser: (newUser: User) => string;
	logout: () => void;
};

export type AuthState = {
	user: User | null;
	isAuthenticated: boolean;
};

export type AuthAction =
	| {
			type: "LOGIN";
			payload: User;
	  }
	| { type: "LOGOUT" };
