import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { FONTS, useFont, type Font } from "../hooks/useFonts";
import ArrowIcon from '../assets/icons/icon-arrow-down.svg?react';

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

        // Outside click only closes: focus stays wherever the person clicked
        function onPointerDown(event: PointerEvent) {
            if (rootRef.current?.contains(event.target as Node)) return;
            setOpen(false);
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
            ArrowDown: () => setActiveIndex((i) => Math.min(i + 1, last)),
            ArrowUp: () => setActiveIndex((i) => Math.max(i - 1, 0)),
            Home: () => setActiveIndex(0),
            End: () => setActiveIndex(last),
            Enter: () => select(FONTS[activeIndex]),
            ' ': () => select(FONTS[activeIndex]),
            Escape: closeList,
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
                aria-controls={listId}
                onClick={() => (open ? closeList() : openList())}
                onKeyDown={onButtonKeyDown}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm font-bold transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-arrow sm:text-base"
            >
                {OPTIONS[font].label}
                <ArrowIcon
                    aria-hidden="true"
                    className={`w-3.5 transition-transform duration-150 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
                />
            </button>

            {/* Always mounted so it can animate out. Visibility is only transitioned
                on close, so the list can receive focus as soon as it opens. */}
            <ul
                ref={listRef}
                id={listId}
                role="listbox"
                tabIndex={-1}
                aria-label="Font"
                aria-activedescendant={open ? optionId(FONTS[activeIndex]) : undefined}
                onKeyDown={onListKeyDown}
                className={`absolute right-0 top-full z-10 mt-2 w-44 origin-top-right rounded-2xl bg-background p-2 shadow-[0_5px_30px_rgb(0_0_0/0.1)] outline-none motion-reduce:transition-none dark:bg-surface dark:shadow-[0_2px_15px_rgb(164_69_237/0.4)] ${
                    open
                        ? 'visible translate-y-0 scale-100 opacity-100 transition-[opacity,translate,scale] duration-150 ease-out'
                        : 'pointer-events-none invisible -translate-y-1 scale-95 opacity-0 transition-[opacity,translate,scale,visibility] duration-100 ease-in'
                }`}
            >
                {FONTS.map((option, index) => (
                    <li
                        key={option}
                        id={optionId(option)}
                        role="option"
                        aria-selected={option === font}
                        onClick={() => select(option)}
                        onPointerEnter={() => setActiveIndex(index)}
                        className={`flex cursor-pointer items-center justify-between rounded-lg px-4 py-2.5 text-base font-bold transition-colors aria-selected:text-text-highlight ${OPTIONS[option].className} ${index === activeIndex ? 'bg-surface dark:bg-white/10' : ''}`}
                    >
                        {OPTIONS[option].label}
                        {option === font && (
                            <span aria-hidden="true" className="size-1.5 rounded-full bg-player" />
                        )}
                    </li>
                ))}
            </ul>
        </div>
    )
}