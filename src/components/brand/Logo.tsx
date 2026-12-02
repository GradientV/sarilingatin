// the store's own logo: the Philippine sun with a fork, spoon, globe and leaf over the
// "sariling atin" lettering. The header shows the lettering on its own (the whole logo is
// too tall for the bar); the footer shows all of it, with the lettering in paper so it
// reads on the dark band. The files and their sizes come from `npm run brand`.
import brand from '@/data/brand-manifest.json';
import { cn } from '@/lib/cn';

type Props = {
    /** 'wordmark' on paper (header, menu); 'full' on the dark footer */
    variant?: 'wordmark' | 'full';
    className?: string;
};

export default function Logo({ variant = 'wordmark', className }: Props) {
    const file = variant === 'wordmark' ? brand.wordmark : brand.reverse;
    return <img src={file.src} width={file.w} height={file.h} alt="Sariling Atin" decoding="async" className={cn('block w-auto', className)} />;
}
