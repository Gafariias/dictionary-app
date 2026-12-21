type props = {
    isDark: boolean;
    onToggle: () => void;
}

export function ThemeSwitch({isDark, onToggle}: props) {
    return(
        <button
            role="switch"
            aria-checked={isDark}
            aria-label="Toggle theme"
            onClick={onToggle}
            className={`relative h-7 w-12 rounded-full transition-colors ${
                isDark ? 'bg-red' : 'bg-border'
            }`}
        >
            <span
                className={`absolute left-0.5 top-0.5 size-6 rounded-full bg-background
                            transition-transform ${isDark ? 'translate-x-5' : ''}`}
            />
        </button>
    )
}