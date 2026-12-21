import { useEffect, useId, useRef, useState } from "react";
import { FONTS, useFont, type Font } from "../hooks/useFonts";
import ArrowIcon from '../assets/arrow.svg?react';

const OPTIONS: Record<Font, { label: string; className: string }> = {
    sans: { label: 'Sans Serif', className: 'font-sans' },
    serif: { label: 'Serif', className: 'font-serif' },
    mono: { label: 'Mono', className: 'font-mono' },
}

export function FontSelect() {
    const { font, setFont } = useFont();
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    const rootRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    const id = useId();
    const listId = `${id}-list`;
    const optionId = (option: Font) => `${id}-${option}`;

    function openList() {
        setActiveIndex(FONTS.indexOf(font));
        setOpen(true);
    }

    function closeList() {
        setOpen(false);
        buttonRef.current?.focus();
    }

    function select(option: Font) {
        setFont(option);
        closeList();
    }

    useEffect(() => {
        if (!open) return;
        listRef.current?.focus();

        function onPointerDown(event: PointerEvent) {
            if (rootRef.current?.contains(event.target as Node)) return;
            closeList();
        }

        document.addEventListener('pointerdown', onPointerDown);
        return () => document.removeEventListener('pointerdown', onPointerDown);
    }, [open])

    function onButtonKeyDown(e: KeyboardEvent) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            openList();
        }
    }

    function onListKeyDown(e: KeyboardEvent) {
        if (e.key === 'Tab') {
            closeList();
            return
        }

        const last = FONTS.length - 1;
        const actions: Record<string, () => void> = {
            ArrowDown: () => setActiveIndex((i: number) => Math.min(i +1, last)),
            ArrowUp: () => setActiveIndex((i: number) => Math.max(i -1, 0)),
            Home: () => setActiveIndex(0),
            End: () => setActiveIndex(last),
            Enter: () => select(FONTS[activeIndex]),
            ' ': () => select(FONTS[activeIndex]),
            Escape: () => closeList(),
        }

        const action = actions[e.key];
        if (action) {
            e.preventDefault();
            action();
        }
    }

    return (
        <div ref={rootRef} className="relative">
            <button
                ref={buttonRef}
                type="button"
                aria-label={`Font: ${OPTIONS[font].label}`}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={open ? listId : undefined}
                onClick={() => (open ? closeList() : openList())}
                onKeyDown={onButtonKeyDown}
                className="flex cursor-pointer items-center gap-3 rounded-md p-2 text-sm font-bold"
            >
                {OPTIONS[font].label}
                <ArrowIcon className={`w-3.5 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
                <ul
                ref={listRef}
                id={listId}
                role="listbox"
                tabIndex={-1}
                aria-label="Font"
                aria-activedescendant={optionId(FONTS[activeIndex])}
                onKeyDown={onListKeyDown}
                className="absolute right-0 top-full z-10 mt-2 w-45 rounded-2xl bg-background py-3 shadow-[0_5px_30px_rgb(0_0_0/0.1)] outline-none dark:bg-surface dark:shadow-[0_2px_15px_rgb(164_69_237/0.4)]"
                >
                {FONTS.map((option, index) => (
                    <li
                    key={option}
                    id={optionId(option)}
                    role="option"
                    aria-selected={option === font}
                    onClick={() => select(option)}
                    onPointerEnter={() => setActiveIndex(index)}
                    className={`cursor-pointer px-6 py-2 text-lg font-bold ${OPTIONS[option].className} `}
                    >
                    {OPTIONS[option].label}
                    </li>
                ))}
                </ul>
            )}
            </div>
    )
}