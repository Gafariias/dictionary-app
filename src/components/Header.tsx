import BookIcon from '../assets/book.svg?react';
import { FontSelect } from './FontSelect';

export default function Header() {
    return(
        <header className="flex items-center justify-between gap-1 w-full bg-red-500">
            <BookIcon />

            <div className="flex items-center justify-between gap-2">
                <FontSelect />
            </div>
        </header>
    )
}