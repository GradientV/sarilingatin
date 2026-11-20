import CategoryNav from '@/components/CategoryNav';
import FavoritesList from '@/components/FavoritesList';
import PageHero from '@/components/PageHero';
import Seo from '@/components/Seo';
import { ArrowLink, OutLink } from '@/components/ui/Arrow';
import { ButtonAnchor } from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import SectionHeading from '@/components/ui/SectionHeading';
import { CATEGORIES, DISHES, TAG_LABELS, dishById, dishesIn, type Dish } from '@/data/menu';
import { site } from '@/data/site';
import { storeSchema } from '@/lib/schema';

const GRILL_IDS = ['pork-bbq', 'lechon-belly', 'lechon-kawali', 'crispy-pata', 'inihaw-na-liempo', 'sinugba', 'grilled-squid', 'chicharon-bulaklak'];

/** the sticky row of links over the full menu, one per category */
const SECTIONS = CATEGORIES.map((category) => ({ id: `menu-${category.id}`, label: category.english }));

function KitchenEntry({ dish }: { dish: Dish }) {
    const tags = (dish.tags ?? []).filter((tag) => tag !== 'favorite');

    return (
        <li className="border-t border-line-2 py-4">
            <h4 className="font-sans text-[1.02rem] font-semibold tracking-normal">
                {dish.name}
                {dish.also && <span className="font-normal text-ink-3"> · {dish.also}</span>}
            </h4>
            <p className="mt-1 text-[0.96rem] leading-relaxed text-ink-2">{dish.description}</p>
            {tags.length > 0 && <p className="mt-1.5 text-[0.85rem] text-ink-3">{tags.map((tag) => TAG_LABELS[tag]).join(' · ')}</p>}
        </li>
    );
}

export default function Menu() {
    const grill = GRILL_IDS.map(dishById).filter((dish): dish is Dish => Boolean(dish));

    return (
        <>
            <Seo pageId="menu" schema={storeSchema()} />
            <PageHero
                photo="steamTableBbq"
                title="Filipino home cooking from the turo-turo counter"
                intro={
                    <p>
                        Adobo, sisig, kare-kare, Bicol express, dinuguan, pancit and more, cooked fresh every day and served the way it is at every carinderia back home.
                    </p>
                }
            >
                <ButtonAnchor href="#kitchen" size="lg">
                    Browse every dish
                </ButtonAnchor>
                <ArrowLink to="/catering">Order by the tray</ArrowLink>
            </PageHero>

            <section aria-labelledby="how-title" className="shell py-20 lg:py-24">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
                    <h2 id="how-title" className="display text-[2.3rem] sm:text-[2.85rem] lg:col-span-5">
                        One, two or three dishes, with rice or noodles
                    </h2>
                    <div className="space-y-5 text-[1.08rem] leading-relaxed text-ink-2 sm:text-lg lg:col-span-6 lg:col-start-7">
                        <p>
                            Turo-turo means “point point.” Walk up to the counter, point at what looks good, and we’ll plate it. Make it a combo of one, two or three ulam (dishes)
                            with rice or pancit, or take any dish home by the container in small, medium or large. Prices are posted at the counter.
                        </p>
                        <p>
                            The counter changes through the day, so not every dish below is out at once. Looking for something specific? Call{' '}
                            <a href={`tel:${site.phone.tel}`} className="link tabular-nums">
                                {site.phone.display}
                            </a>{' '}
                            and ask what’s on today.
                        </p>
                    </div>
                </div>
            </section>

            <section aria-labelledby="fav-title" className="bg-paper-2">
                <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
                    <div className="lg:col-span-5">
                        <div className="lg:sticky lg:top-28">
                            <SectionHeading
                                id="fav-title"
                                title="The dishes our regulars order most"
                                intro={<p>First time at a Filipino turo-turo? Start with these, then ask at the counter what came out of the kitchen today.</p>}
                            />
                            <figure className="mt-10">
                                <Photo photo="mustTry" sizes="(min-width: 1024px) 38vw, 92vw" className="aspect-[16/10] w-full" />
                                <figcaption className="mt-2.5 text-[0.88rem] text-ink-3">The day’s must-try, marked at the counter</figcaption>
                            </figure>
                        </div>
                    </div>
                    <FavoritesList className="self-start lg:col-span-7" />
                </div>
            </section>

            <section aria-labelledby="grill-title" className="on-dark bg-night text-white/78">
                <div className="shell grid gap-14 py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
                    <div className="lg:col-span-6">
                        <SectionHeading
                            id="grill-title"
                            title={'Barbecue, lechon belly and crispy pata'}
                            intro={
                                <p>
                                    The part of the menu you can smell from the sidewalk. Barbecue sticks come off the grill all day; lechon belly and crispy pata are worth planning a
                                    trip around.
                                </p>
                            }
                        />
                        <ul className="mt-10 grid gap-x-8 border-t border-white/20 sm:grid-cols-2">
                            {grill.map((dish) => (
                                <li key={dish.id} className="border-b border-white/12 py-3.5">
                                    <p className="font-semibold text-paper">{dish.name}</p>
                                    <p className="mt-0.5 text-[0.93rem] leading-relaxed text-white/68">{dish.description}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="grid grid-cols-2 gap-4 self-start sm:gap-5 lg:col-span-5 lg:col-start-8">
                        <Photo photo="porkBbq" sizes="(min-width: 1024px) 40vw, 92vw" className="col-span-2 aspect-[16/10] w-full" />
                        <Photo photo="lechonBellySlice" sizes="(min-width: 1024px) 20vw, 46vw" className="aspect-square w-full" />
                        <Photo photo="grilledSquid" sizes="(min-width: 1024px) 20vw, 46vw" className="aspect-square w-full" />
                    </div>
                </div>
            </section>

            <section id="kitchen" aria-labelledby="kitchen-title" className="scroll-mt-20">
                <div className="shell pt-20 pb-10 lg:pt-28">
                    <SectionHeading
                        id="kitchen-title"
                        title="Everything our kitchen makes"
                        intro={<p>{DISHES.length} dishes, grouped the Filipino way: by what’s in the pot.</p>}
                    />
                </div>

                <CategoryNav items={SECTIONS} label="Menu sections" />

                {/* one category per row, like a printed menu: the name on the left (it stays in view
                    while you read), the dishes in two columns on the right */}
                <div className="shell pt-6 pb-20 lg:pb-28">
                    {CATEGORIES.map((category) => (
                        <section
                            key={category.id}
                            id={`menu-${category.id}`}
                            aria-labelledby={`menu-${category.id}-title`}
                            className="grid scroll-mt-32 gap-x-10 gap-y-4 border-b border-line py-12 last:border-0 lg:grid-cols-12"
                        >
                            <div className="lg:col-span-4">
                                <div className="lg:sticky lg:top-40">
                                    <h3 id={`menu-${category.id}-title`} className="text-[2rem] sm:text-[2.3rem]">
                                        {category.english}
                                    </h3>
                                    <p className="mt-2 max-w-xs text-ink-3">{category.blurb}</p>
                                </div>
                            </div>
                            <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
                                {dishesIn(category.id).map((dish) => (
                                    <KitchenEntry key={dish.id} dish={dish} />
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>

                <div className="shell pb-24">
                    <aside aria-labelledby="allergy-title" className="grid gap-6 border-y border-line py-10 lg:grid-cols-12 lg:gap-10">
                        <h2 id="allergy-title" className="display text-[1.9rem] lg:col-span-4">
                            Allergies and dietary needs
                        </h2>
                        <div className="lg:col-span-7 lg:col-start-6">
                            <p className="text-[1.05rem] leading-relaxed text-ink-2">
                                Filipino cooking leans on pork, shrimp paste (bagoong), fish sauce (patis), peanuts, soy and coconut, often in dishes you wouldn’t expect. If you have
                                an allergy or a dietary need, please ask us before you order and we’ll tell you what’s in each dish.
                            </p>
                            <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2">
                                <OutLink href={`tel:${site.phone.tel}`}>Ask us at {site.phone.display}</OutLink>
                                <ArrowLink to="/catering">Feeding a crowd? See the trays</ArrowLink>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
        </>
    );
}
