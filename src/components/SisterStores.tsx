import Photo from '@/components/ui/Photo';
import { SISTER_STORES } from '@/data/story';
import { cn } from '@/lib/cn';

/** the family's other stores: the photo when there is one, then the name, address and phone */
export default function SisterStores({ className }: { className?: string }) {
    if (!SISTER_STORES.length) return null;

    return (
        <ul className={cn('grid gap-x-8 gap-y-12 md:grid-cols-3', className)}>
            {SISTER_STORES.map((store) => (
                <li key={store.name} className="flex flex-col border-t border-line pt-5">
                    <p className="label">{store.area}</p>
                    <h3 className="mt-2 text-[1.55rem]">{store.name}</h3>
                    <p className="mt-2 text-ink-2">{store.note}</p>
                    <p className="mt-4 text-ink-2">{store.address}</p>
                    {store.phone && (
                        <a href={`tel:${store.phone.tel}`} className="mt-1 font-semibold text-ink tabular-nums hover:text-red-600 hover:underline">
                            {store.phone.display}
                        </a>
                    )}
                    {store.photo && <Photo photo={store.photo} sizes="(min-width: 768px) 30vw, 92vw" className="mt-6 aspect-[4/3] w-full" />}
                </li>
            ))}
        </ul>
    );
}
