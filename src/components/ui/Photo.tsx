// a responsive <img>: the phone-sized file on small screens, the big one on large
// screens, and the real width/height from src/data/image-manifest.json so the
// page doesn't jump while it loads. Until the file arrives, the box shows paper-2.
import manifest from '@/data/image-manifest.json';
import { PHOTOS, type PhotoInfo, type PhotoKey } from '@/data/photos';
import { cn } from '@/lib/cn';

type Size = { w: number; h: number };
const SIZES = manifest as Record<string, Size & { sm?: Size }>;

function sources(info: PhotoInfo) {
    const size = SIZES[info.src];
    const small = info.src.replace(/\.webp$/, '-sm.webp');
    return { size, srcSet: size?.sm ? `${small} ${size.sm.w}w, ${info.src} ${size.w}w` : undefined };
}

type Props = {
    photo: PhotoKey | PhotoInfo;
    /** the CSS width the image is shown at, for the browser to pick a file. e.g. '(min-width: 1024px) 40vw, 100vw' */
    sizes: string;
    className?: string;
    /** the main above-the-fold image: loads right away, ahead of everything else */
    priority?: boolean;
    /** other above-the-fold images: load right away, at normal priority */
    eager?: boolean;
    alt?: string;
};

export default function Photo({ photo, sizes, className, priority = false, eager = false, alt }: Props) {
    const info: PhotoInfo = typeof photo === 'string' ? PHOTOS[photo] : photo;
    const { size, srcSet } = sources(info);

    return (
        <img
            src={info.src}
            srcSet={srcSet}
            sizes={srcSet ? sizes : undefined}
            width={size?.w}
            height={size?.h}
            alt={alt ?? info.alt}
            loading={priority || eager ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : undefined}
            className={cn('bg-paper-2 object-cover', className)}
            style={info.focus ? { objectPosition: info.focus } : undefined}
        />
    );
}

/**
 * one of the store's photos washed into a dark band, like a faded print: it keeps only its
 * light and shade and takes the band's charcoal. It fills the nearest positioned parent,
 * which needs `bg-night`, `isolate` and `overflow-hidden`. Decorative, so screen readers
 * skip it. `className` sets how strongly it shows (opacity); `position` moves the crop
 * (an object-position like '50% 60%'; the photo's own focus point otherwise).
 */
type BackdropProps = { photo: PhotoKey; className?: string; position?: string; priority?: boolean };

export function Backdrop({ photo, className, position, priority = false }: BackdropProps) {
    const info: PhotoInfo = PHOTOS[photo];
    const { srcSet } = sources(info);
    const objectPosition = position ?? info.focus;

    return (
        <img
            src={info.src}
            srcSet={srcSet}
            sizes="100vw"
            alt=""
            aria-hidden="true"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={cn('pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover mix-blend-luminosity select-none', className)}
            style={objectPosition ? { objectPosition } : undefined}
        />
    );
}
