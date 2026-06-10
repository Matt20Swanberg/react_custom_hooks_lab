import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue = null) {

    const storedValue = localStorage.getItem(key)

    const [state, setState] = useState(storedValue ? storedValue : initialValue);

    useEffect(() => {
        localStorage.setItem(key, state)
    }, [key, state])

    return [state, setState];
}
