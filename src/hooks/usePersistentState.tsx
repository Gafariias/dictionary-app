import { useCallback, useEffect, useRef, useState } from "react";

export function usePersistentState<T>(key: string, initialValue: T) {
    const initialRef = useRef<T>(initialValue)

    const [value, setValue] = useState<T>(() => {
        try {
            const item = window.localStorage.getItem(key)
            return item ? JSON.parse(item) : initialRef.current
        } catch (error) {
            console.error(`Error parsing localStorage item for key "${key}":`, error)
            return initialRef.current
        }
    })

    const valueRef = useRef<T>(value);
    valueRef.current = value;

    const save = useCallback(
        (newValue: T | ((prev: T) => T)) => {
            const next = 
                newValue instanceof Function ? newValue(valueRef.current) : newValue
            setValue(next)
            try {
                window.localStorage.setItem(key, JSON.stringify(next))
            } catch (error) {
                console.error(`Error saving to localStorage for key "${key}":`, error)
            }
        },
        [key]
    );

    const remover = useCallback(() => {
        setValue(initialRef.current)
        try {
            window.localStorage.removeItem(key)
        } catch (error) {
            console.error(`Error removing localStorage item for key "${key}":`, error)
        }
    }, [key])

    // Sync with changes made on other tabs/windows
    useEffect(() => {
        function onChange(e: StorageEvent) {
            if (e.storageArea !== window.localStorage || e.key !== key) return
            try {
                setValue(
                    e.newValue !== null
                        ? (JSON.parse(e.newValue) as T)
                        : initialRef.current
                )
            } catch {
                setValue(initialRef.current)
            }
        }
        window.addEventListener('storage', onChange)
        return () => window.removeEventListener('storage', onChange)
    }, [key])

    return [value, save, remover] as const
}