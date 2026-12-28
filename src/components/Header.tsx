import BookIcon from '../assets/icons/logo.svg?react';
import { FontSelect } from './FontSelect';
import { ThemeToggle } from './ThemeToggle';

export default function Header() {
    return(
        <header className="flex items-center justify-between gap-1 w-full">
            <BookIcon />

            <div className="flex items-center justify-between gap-2">
                <FontSelect />
                <span aria-hidden="true" className="h-8 w-px bg-text-subtle" />
                <ThemeToggle />
            </div>
        </header>
    )
}