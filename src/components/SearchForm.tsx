import { useId, useState } from "react";

type searchFormProps = {
    onSearch: (word: string) => void;
    initialValue?: string;
}

export function SearchForm({ onSearch, initialValue }: searchFormProps) {
    const [text, setText] = useState(initialValue ?? "");
    const [showError, setShowError] = useState(false);

    const id = useId();
    const errorId = `${id}-error`;

    return(
        <form
            role="search"
            noValidate
            className="w-full  my-4"
            onSubmit={(e) => {
                e.preventDefault();
                const word = text.trim();
                setShowError(!word);
                if (word) onSearch(word);
            }}
        >
            <div
                className={`flex items-center rounded-2xl border bg-surface transition-colors ${
                    showError ? 'border-error' : 'border-transparent focus-within:border-search'
                }`}
            >
                <input
                    id={id}
                    type="search"
                    value={text}
                    onChange={(e) => {
                        setText(e.target.value);
                        setShowError(false);
                    }}
                    placeholder="Search for any word…"
                    autoComplete="off"
                    enterKeyHint="search"
                    aria-invalid={showError}
                    aria-describedby={showError ? errorId : undefined}
                    className="w-full rounded-2xl border-none bg-surface py-2 pl-6 text-sm font-bold caret-search outline-none placeholder:text-text-subtle transition-colors focus-within:border-search sm:py-4 sm:text-xl [&::-webkit-search-cancel-button]:hidden"
                />
                
                <button
                    type="submit"
                    aria-label="Search"
                    className="mr-2 cursor-pointer rounded-lg p-3 focus-visible:outline-2 focus-visible:outline-search"
                >
                    <svg aria-hidden="true" viewBox="0 0 18 18" className="size-4 fill-none stroke-search stroke-2">
                        <circle cx="7.5" cy="7.5" r="6" />
                        <path d="m12 12 5 5" />
                    </svg>
                </button>
            </div>
            <span className={`flex items-center transition-colors text-sm text-error ${
                    showError ? "block" : 'hidden'
            }`}>Whoops, can’t be empty…</span>
        </form>
    )
}