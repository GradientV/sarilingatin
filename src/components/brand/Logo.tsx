// the wordmark: the name in serif capitals, like the letters on the store's awning,
// with what the store is underneath in small spaced capitals.
import { cn } from '@/lib/cn';

type Props = {
    /** 'paper' for the dark top bar, footer and photo bands */
    tone?: 'red' | 'paper';
    size?: 'sm' | 'md';
    className?: string;
};

export default function Logo({ tone = 'red', size = 'md', className }: Props) {
    return (
        <span className={cn('block leading-none', className)}>
            <span
                className={cn(
                    'block font-display font-semibold tracking-[0.07em] uppercase',
                    size === 'sm' ? 'text-[1.28rem]' : 'text-[1.5rem]',
                    tone === 'red' ? 'text-red-600' : 'text-paper'
                )}
            >
                Sariling Atin
            </span>
            <span
                className={cn(
                    'mt-[0.45rem] block font-semibold tracking-[0.25em] uppercase',
                    size === 'sm' ? 'text-[0.54rem]' : 'text-[0.6rem]',
                    tone === 'red' ? 'text-ink-3' : 'text-white/65'
                )}
            >
                Filipino Grill &amp; Grocery
            </span>
        </span>
    );
}
