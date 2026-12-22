import BookIcon from '../assets/book.svg?react';
import { FontSelect } from './FontSelect';
import { ThemeToggle } from './ThemeToggle';

export default function Header() {


    return(
        <header className="flex items-center justify-between gap-1 w-full">
            <BookIcon />

            <div className="flex items-center justify-between gap-2">
                <FontSelect />
                <ThemeToggle />
            </div>
        </header>
    )
}