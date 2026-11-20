import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Props = {
    title: ReactNode;
    intro?: ReactNode;
    align?: 'left' | 'center';
    id?: string;
    className?: string;
    as?: 'h1' | 'h2';
    /** links or buttons under the intro */
    children?: ReactNode;
};

/** a section's headline and a sentence or two under it. Inside a dark band (`on-dark`) the text turns light by itself */
export default function SectionHeading({ title, intro, align = 'left', id, className, as: Tag = 'h2', children }: Props) {
    return (
        <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
            <Tag id={id} className="display text-[2.3rem] sm:text-[2.85rem] lg:text-[3.15rem]">
                {title}
            </Tag>
            {intro && <div className="mt-4 text-[1.08rem] leading-relaxed text-ink-2 sm:text-lg [.on-dark_&]:text-white/78">{intro}</div>}
            {children && <div className={cn('mt-7 flex flex-wrap items-center gap-x-7 gap-y-4', align === 'center' && 'justify-center')}>{children}</div>}
        </div>
    );
}
