"use client";
import {
	createContext,
	useContext,
	useReducer,
	useEffect,
	ReactNode,
} from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import { AuthContextType, AuthState, AuthAction, User } from "../types/types";

const initialState = { user: null, isAuthenticated: false };

const signupData = {
	email: "",
	password: "",
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function reducer(state: AuthState, action: AuthAction): AuthState {
	switch (action.type) {
		case "LOGIN":
			return {
				...state,
				user: action.payload,
				isAuthenticated: true,
			};
		case "LOGOUT":
			return {
				...state,
				user: null,
				isAuthenticated: false,
			};
		default:
			throw new Error("unknown action requested");
	}
}

function AuthProvider({ children }: { children: ReactNode }) {
	const [users, setUsers] = useLocalStorageState<User[]>([], "formapp_session");
	const [{ user, isAuthenticated }, dispatch] = useReducer(
		reducer,
		initialState,
		() => {
			if (users.length > 0) {
				return {
					user: users[0],
					isAuthenticated: true,
				};
			} else {
				return { user: null, isAuthenticated: false };
			}
		}
	);

	function login(email: string, password: string) {
		const user = users.find(
			(u) => u.email === email && u.password === password
		);
		if (user) {
			dispatch({ type: "LOGIN", payload: user });
			return `Login successful! Welcome back ${user.firstName}`;
		} else {
			return "Invalid email or password";
		}
	}
	function postSignupData(email: string, password: string) {
		signupData.email = email;
		signupData.password = password;
	}
	function getSignupData() {
		return signupData;
	}
	function createUser(newUser: User) {
		const currentUsers = users || [];
		const userExists = currentUsers.some(
			(user) => user.email === newUser.email
		);
		if (userExists) {
			return "User already exists! Please login";
		}
		setUsers([...currentUsers, newUser]);
		dispatch({ type: "LOGIN", payload: newUser });
		return "Signup successful!";
	}
	function logout() {
		dispatch({ type: "LOGOUT" });
	}

	return (
		<AuthContext.Provider
			value={{
				user,
				isAuthenticated,
				login,
				postSignupData,
				getSignupData,
				createUser,
				logout,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
}

function useAuth() {
	const context = useContext(AuthContext);
	if (context === undefined)
		throw new Error("context was used outside Authprovider ");
	return context;
}
export { AuthProvider, useAuth };
