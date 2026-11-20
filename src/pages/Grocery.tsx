import PageHero from '@/components/PageHero';
import Seo from '@/components/Seo';
import { ArrowLink, OutLink } from '@/components/ui/Arrow';
import { ButtonLink } from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import SectionHeading from '@/components/ui/SectionHeading';
import { AISLES } from '@/data/grocery';
import { PHOTOS, type PhotoKey } from '@/data/photos';
import { site } from '@/data/site';
import { storeSchema } from '@/lib/schema';

const HERO_PHOTO: PhotoKey = 'grocerySauces';

/** the other aisles that have a photo, shown as a row before the list */
const AISLE_PHOTOS = AISLES.map((aisle) => aisle.photo).filter((photo): photo is PhotoKey => Boolean(photo) && photo !== HERO_PHOTO);

export default function Grocery() {
    return (
        <>
            <Seo pageId="grocery" schema={storeSchema()} />
            <PageHero
                photo={HERO_PHOTO}
                title="A Filipino grocery on Queens Boulevard"
                intro={
                    <p>
                        When we opened in 2014 we were the first Filipino grocery on the south side of the boulevard. The shelves are still stocked with the sauces, snacks, sweets
                        and frozen favorites that taste like home.
                    </p>
                }
            >
                <ButtonLink to="/visit" size="lg">
                    Hours and directions
                </ButtonLink>
                <OutLink href={`tel:${site.phone.tel}`}>Call to ask what’s in stock</OutLink>
            </PageHero>

            <section aria-labelledby="aisles-title" className="shell py-20 lg:py-28">
                <SectionHeading
                    id="aisles-title"
                    title="What you’ll find on the shelves"
                    intro={
                        <p>
                            Stock changes with every delivery, so think of this as a tour, not a catalog. If you’re looking for something specific, give us a call before you come.
                        </p>
                    }
                />

                <ul className="mt-12 grid grid-cols-3 gap-3 sm:gap-5">
                    {AISLE_PHOTOS.map((photo) => (
                        <li key={photo}>
                            <figure>
                                <Photo photo={photo} sizes="(min-width: 640px) 30vw, 46vw" className="aspect-[3/4] w-full" />
                                <figcaption className="mt-2.5 text-[0.88rem] text-ink-3">{PHOTOS[photo].caption}</figcaption>
                            </figure>
                        </li>
                    ))}
                </ul>

                <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {AISLES.map((aisle) => (
                        <section key={aisle.id} aria-labelledby={`aisle-${aisle.id}`} className="border-t border-line pt-5">
                            <h3 id={`aisle-${aisle.id}`} className="text-[1.6rem]">
                                {aisle.english}
                            </h3>
                            <p className="mt-2 leading-relaxed text-ink-2">{aisle.body}</p>
                            <p className="mt-3 text-[0.93rem] text-ink-3">{aisle.examples.join(', ')}</p>
                        </section>
                    ))}
                </div>
            </section>

            <section aria-labelledby="merienda-title" className="bg-paper-2">
                <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
                    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-6">
                        <Photo photo="taho" sizes="(min-width: 1024px) 24vw, 46vw" className="aspect-[3/4] w-full" />
                        <Photo photo="crispyPancit" sizes="(min-width: 1024px) 24vw, 46vw" className="aspect-[3/4] w-full sm:mt-16" />
                    </div>
                    <div className="lg:col-span-5 lg:col-start-8 lg:self-center">
                        <SectionHeading
                            id="merienda-title"
                            title="Snacks for the afternoon, and treats to bring home"
                            intro={
                                <p>
                                    Merienda is the snack between meals, and pasalubong is the treat you bring home for everyone else. We have both: kakanin in the cooler, turon and
                                    sweets from the kitchen, and bags of chichirya for the road.
                                </p>
                            }
                        >
                            <ArrowLink to="/menu#menu-merienda">Snacks and desserts on the menu</ArrowLink>
                        </SectionHeading>
                    </div>
                </div>
            </section>

            <section aria-label="Good to know" className="shell grid gap-10 py-20 md:grid-cols-2 lg:py-24">
                <div className="border-t border-line pt-5">
                    <h2 className="text-[1.6rem]">Paying</h2>
                    <p className="mt-2 leading-relaxed text-ink-2">{site.payment}.</p>
                </div>
                <div className="border-t border-line pt-5">
                    <h2 className="text-[1.6rem]">Lunch, then groceries</h2>
                    <p className="mt-2 leading-relaxed text-ink-2">
                        The turo-turo counter is inside the grocery, so you can eat first and shop after. Open daily, same hours as the kitchen.
                    </p>
                </div>
            </section>
        </>
    );
}
