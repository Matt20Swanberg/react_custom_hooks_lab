import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue = null) {

    // Retrieve any previously saved value from localStorage
    const storedValue = localStorage.getItem(key)

    // Initialize state using saved data or the provided default value
    const [state, setState] = useState(storedValue ? storedValue : initialValue);

    // Persist state changes to localStorage
    useEffect(() => {
        localStorage.setItem(key, state)
    }, [key, state])

    // Return state and setter so the hook behaves like useState
    return [state, setState];
}