// the opening of every inside page. Two looks:
//   photo: the headline and intro on paper, with one of the store's photos beside it, big
//   dark:  the headline on charcoal, with a photo faded in behind it (`backdrop`)
import type { ReactNode } from 'react';
import Photo, { Backdrop } from '@/components/ui/Photo';
import { PHOTOS, type PhotoKey } from '@/data/photos';

type Props = {
    title: ReactNode;
    intro: ReactNode;
    /** buttons and links under the intro */
    children?: ReactNode;
} & ({ photo: PhotoKey; backdrop?: never } | { backdrop: PhotoKey; photo?: never });

const H1 = 'display text-[2.55rem] leading-[1.02] sm:text-[3.3rem] lg:text-[3.85rem]';

export default function PageHero({ title, intro, children, photo, backdrop }: Props) {
    if (backdrop) {
        return (
            <section className="on-dark relative isolate overflow-hidden bg-night text-white/80">
                {/* softened so any signs in the photo read as texture, not as words or numbers */}
                <Backdrop photo={backdrop} priority className="scale-110 opacity-[0.3] blur-[6px]" />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-night via-night/80 to-night/30" />
                <div className="shell py-20 sm:py-24 lg:py-32">
                    <div className="max-w-2xl">
                        <h1 className={H1}>{title}</h1>
                        <div className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">{intro}</div>
                        {children && <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">{children}</div>}
                    </div>
                </div>
            </section>
        );
    }

    const caption = photo ? PHOTOS[photo].caption : undefined;

    return (
        <section className="border-b border-line">
            <div className="shell grid gap-12 pt-12 pb-16 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-16 lg:pb-20">
                <div className="lg:col-span-6">
                    <h1 className={H1}>{title}</h1>
                    <div className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2 sm:text-xl">{intro}</div>
                    {children && <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">{children}</div>}
                </div>
                {photo && (
                    <figure className="lg:col-span-6">
                        <Photo photo={photo} sizes="(min-width: 1024px) 46vw, 92vw" priority className="aspect-[4/3] w-full" />
                        {caption && <figcaption className="mt-3 text-[0.9rem] text-ink-3">{caption}</figcaption>}
                    </figure>
                )}
            </div>
        </section>
    );
}
