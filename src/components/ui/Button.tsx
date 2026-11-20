// buttons: square-cornered and text only (no icons). 'solid' is the store's red and is
// the one main action in a section; 'outline' is the second choice. Inside a dark band
// (an ancestor with the `on-dark` class) the outline turns white by itself.
// <ButtonLink> is a page on this site, <ButtonAnchor> a phone number, a #section or
// another site, and buttonClasses() styles a real <button>.
import type { ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router';
import { cn } from '@/lib/cn';

type Variant = 'solid' | 'outline';
type Size = 'sm' | 'md' | 'lg';

export type ButtonStyle = { variant?: Variant; size?: Size; className?: string };

export function buttonClasses({ variant = 'solid', size = 'md', className }: ButtonStyle = {}) {
    return cn(
        'inline-flex items-center justify-center gap-2 rounded-[var(--radius-ui)] border text-center leading-tight font-semibold whitespace-nowrap',
        'transition-[background-color,border-color,color] duration-150 disabled:cursor-not-allowed disabled:opacity-45',
        size === 'sm' && 'min-h-10 px-4 text-[0.9rem]',
        size === 'md' && 'min-h-12 px-5 text-[0.98rem]',
        size === 'lg' && 'min-h-13 px-7 text-[1.02rem]',
        variant === 'solid' && 'border-red-600 bg-red-600 text-white hover:border-red-700 hover:bg-red-700',
        variant === 'outline' &&
            'border-ink/70 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper ' +
                '[.on-dark_&]:border-white/60 [.on-dark_&]:text-white [.on-dark_&]:hover:border-white [.on-dark_&]:hover:bg-white [.on-dark_&]:hover:text-ink',
        className
    );
}

type LinkProps = ButtonStyle & { to: string; children: ReactNode } & Omit<ComponentProps<typeof Link>, 'to' | 'className' | 'children'>;

export function ButtonLink({ variant, size, className, children, ...rest }: LinkProps) {
    return (
        <Link className={buttonClasses({ variant, size, className })} {...rest}>
            {children}
        </Link>
    );
}

type AnchorProps = ButtonStyle & ComponentProps<'a'>;

export function ButtonAnchor({ variant, size, className, children, ...rest }: AnchorProps) {
    const external = rest.href?.startsWith('http');
    return (
        <a className={buttonClasses({ variant, size, className })} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
            {children}
        </a>
    );
}
