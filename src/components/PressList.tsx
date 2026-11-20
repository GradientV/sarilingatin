// press coverage as a plain list: the outlet, what it said, the year, and a link to the piece.
import { PRESS } from '@/data/story';
import { cn } from '@/lib/cn';

export default function PressList({ className }: { className?: string }) {
    return (
        <ul className={cn('border-t border-line', className)}>
            {PRESS.map((item) => (
                <li key={item.outlet} className="border-b border-line">
                    <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_auto] sm:items-baseline"
                    >
                        <span className="display text-[1.45rem] decoration-1 underline-offset-[5px] group-hover:underline">{item.outlet}</span>
                        <span className="text-ink-2">{item.note}</span>
                        <span className="text-[0.95rem] text-ink-3 tabular-nums">
                            {item.year}
                            <span aria-hidden="true" className="ml-3 text-red-600 transition-transform group-hover:translate-x-0.5">
                                ↗
                            </span>
                            <span className="sr-only"> (opens {item.outlet} in a new tab)</span>
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    );
}
