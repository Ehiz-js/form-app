"use client";

import { useState, useEffect } from "react";

export function useLocalStorageState<T>(initialState: T, key: string) {
	const [value, setValue] = useState<T>(initialState);

	useEffect(() => {
		const storedValue = localStorage.getItem(key);
		if (storedValue) {
			setValue(JSON.parse(storedValue));
		}
	}, [key]);

	useEffect(() => {
		localStorage.setItem(key, JSON.stringify(value));
	}, [key, value]);

	return [value, setValue] as const;
}
