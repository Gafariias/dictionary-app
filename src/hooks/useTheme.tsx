import { useEffect, useState } from "react";
import { usePersistentState } from "./usePersistentState";

export type Theme = 'light' | 'dark';

const DARK_QUERY = window.matchMedia('(prefers-color-scheme: dark)');

export function useTheme() {
    const [chosenTheme, setChosenTheme] = usePersistentState<Theme | null>('theme', null);
    const [systemIsDark, setSystemIsDark] = useState<boolean>(
        () => DARK_QUERY.matches
    );

    useEffect(() => {
        const query = DARK_QUERY;
        const handleChange = (event: MediaQueryListEvent) => {
            setSystemIsDark(event.matches);
        }
        query.addEventListener('change', handleChange);
        return () => query.removeEventListener('change', handleChange);
    }, [])

    const isDark = chosenTheme ? chosenTheme === 'dark' : systemIsDark;

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark);
    }, [isDark])

    const toggle = () => setChosenTheme(isDark ? 'light' : 'dark');

    return { isDark, toggle };
}