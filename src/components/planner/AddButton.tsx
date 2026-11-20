// the "add this to my list" button used all over the planner. After a click it turns
// dark and says "Added" for a moment, so it's clear something happened, then goes back.
// The button keeps its size: the normal content stays in place, just hidden.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Props = {
    onAdd: () => void;
    /** what a screen reader hears, e.g. "Add a full tray of Pork Adobo ($95) to my list" */
    describe: string;
    children: ReactNode;
    className?: string;
};

export default function AddButton({ onAdd, describe, children, className }: Props) {
    const [added, setAdded] = useState(false);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    function click() {
        onAdd();
        setAdded(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setAdded(false), 1400);
    }

    return (
        <button
            type="button"
            onClick={click}
            aria-label={describe}
            className={cn(
                'relative inline-grid rounded-[var(--radius-ui)] border text-left transition-colors duration-200',
                added ? 'border-ink bg-ink text-paper' : 'border-line bg-white text-ink hover:border-ink',
                className
            )}
        >
            <span className={cn('col-start-1 row-start-1', added && 'invisible')}>{children}</span>
            {added && (
                <span aria-hidden="true" className="col-start-1 row-start-1 grid animate-fade place-items-center text-[0.9rem] font-semibold">
                    Added
                </span>
            )}
        </button>
    );
}
