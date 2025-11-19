"use client";
import {
	createContext,
	useContext,
	useReducer,
	useEffect,
	ReactNode,
} from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import { AuthContextType, AuthState, AuthAction } from "../types/types";

const initialState = { user: null, isAuthenticated: false };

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
	const [users, setUsers] = useLocalStorageState([], "formapp_session");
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

	function login(email: string, password: string): string {
		return "eogs";
	}
	function signup(email: string, password: string): string {
		return "eogs";
	}
	function logout() {}

	return (
		<AuthContext.Provider
			value={{ user, isAuthenticated, login, signup, logout }}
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
