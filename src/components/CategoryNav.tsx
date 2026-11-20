// the row of section links over a long list (the menu's categories). It sticks under the
// header, scrolls sideways on phones, and underlines the section on screen as you read.
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

type Item = { id: string; label: string };

export default function CategoryNav({ items, label, className }: { items: Item[]; label: string; className?: string }) {
    const [current, setCurrent] = useState<string | null>(null);

    useEffect(() => {
        const sections = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => Boolean(el));
        if (!sections.length || !('IntersectionObserver' in window)) return;
        // a section counts as "on screen" while it crosses a line a third of the way down.
        // if two do at once, the one that comes first in the list wins
        const onScreen = new Set<string>();
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) onScreen.add(entry.target.id);
                    else onScreen.delete(entry.target.id);
                }
                const first = items.find((item) => onScreen.has(item.id));
                if (first) setCurrent(first.id);
            },
            { rootMargin: '-33% 0px -66% 0px' }
        );
        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, [items]);

    return (
        <nav aria-label={label} className={cn('sticky top-[4.5rem] z-20 border-y border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/90', className)}>
            <ul className="no-scrollbar shell flex gap-7 overflow-x-auto">
                {items.map((item) => (
                    <li key={item.id} className="shrink-0">
                        <a
                            href={`#${item.id}`}
                            aria-current={current === item.id ? 'true' : undefined}
                            className={cn(
                                'block border-b-2 py-3.5 text-[0.95rem] font-semibold whitespace-nowrap transition-colors',
                                current === item.id ? 'border-red-600 text-ink' : 'border-transparent text-ink-3 hover:text-ink'
                            )}
                        >
                            {item.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
