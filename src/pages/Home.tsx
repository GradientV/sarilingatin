import FavoritesList from '@/components/FavoritesList';
import HoursTable from '@/components/HoursTable';
import MapFacade from '@/components/MapFacade';
import PaskoCallout from '@/components/PaskoCallout';
import PressList from '@/components/PressList';
import Seo from '@/components/Seo';
import StoreStatus from '@/components/StoreStatus';
import { ArrowLink, OutLink } from '@/components/ui/Arrow';
import { ButtonLink } from '@/components/ui/Button';
import Photo, { Backdrop } from '@/components/ui/Photo';
import SectionHeading from '@/components/ui/SectionHeading';
import { AISLES } from '@/data/grocery';
import { LECHON_SIZES, PARTY_SET, TRAY_DISH_COUNT, TRAY_FACTS } from '@/data/menu';
import { remittanceHours, site } from '@/data/site';
import { ANNIVERSARY_QUOTE } from '@/data/story';
import { formatRange } from '@/lib/hours';
import { money } from '@/lib/format';
import { storeSchema } from '@/lib/schema';

/** the headline and the facts on the left; on wide screens the counter photo fills the right half,
    edge to edge. On phones the photo comes first, so the food is the first thing you see */
function Hero() {
    return (
        <section className="relative border-b border-line">
            <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                <Photo photo="steamTable" sizes="(min-width: 1024px) 50vw, 100vw" priority className="aspect-[4/3] w-full lg:aspect-auto lg:h-full" />
            </div>
            <div className="shell lg:grid lg:min-h-[min(46rem,calc(100svh-7rem))] lg:grid-cols-2">
                <div className="pt-10 pb-12 sm:pt-14 lg:self-center lg:py-20 lg:pr-14 xl:pr-20">
                    <h1 className="display text-[2.6rem] leading-[1.02] sm:text-[3.5rem] xl:text-[4.1rem]">Filipino food, groceries and balikbayan boxes in Elmhurst</h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2 sm:text-xl">
                        Home cooking at the turo-turo counter, party trays and whole lechon, a full Filipino grocery, and money and boxes sent home to the Philippines.
                        Family-run on Queens Boulevard since 2014.
                    </p>
                    <div className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                        <ButtonLink to="/menu" size="lg" className="max-sm:px-3">
                            See the menu
                        </ButtonLink>
                        <ButtonLink to="/catering" variant="outline" size="lg" className="max-sm:px-3">
                            Party trays
                        </ButtonLink>
                    </div>
                    <dl className="mt-12 flex flex-col gap-x-10 gap-y-5 border-t border-line pt-6 text-[0.98rem] sm:flex-row sm:flex-wrap">
                        <div>
                            <dt className="label">Store hours</dt>
                            <dd className="mt-1.5 text-ink-2">
                                <StoreStatus />
                            </dd>
                        </div>
                        <div>
                            <dt className="label">Padala counter</dt>
                            <dd className="mt-1.5 text-ink-2 tabular-nums">Daily {formatRange(remittanceHours)}</dd>
                        </div>
                        <div>
                            <dt className="label">Address</dt>
                            <dd className="mt-1.5">
                                <a href={site.links.directions} target="_blank" rel="noreferrer" className="text-ink-2 hover:text-red-600 hover:underline">
                                    {site.address.street}, {site.address.city}
                                </a>
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </section>
    );
}

function Counter() {
    return (
        <section aria-labelledby="counter-title" className="shell py-20 lg:py-28">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                    <div className="lg:sticky lg:top-28">
                        <SectionHeading
                            id="counter-title"
                            title="Home cooking, served turo-turo style"
                            intro={
                                <p>
                                    Turo-turo means “point point.” Walk up to the counter, point at what looks good, and make it a meal of one, two or three dishes with rice or
                                    noodles. The trays change through the day, and prices are posted at the counter.
                                </p>
                            }
                        >
                            <ArrowLink to="/menu">See every dish</ArrowLink>
                        </SectionHeading>
                    </div>
                </div>
                <div className="lg:col-span-7">
                    <div className="grid grid-cols-2 gap-4 sm:gap-5">
                        <figure>
                            <Photo photo="porkBbq" sizes="(min-width: 1024px) 28vw, 46vw" className="aspect-[4/5] w-full" />
                            <figcaption className="mt-2.5 text-[0.88rem] text-ink-3">Pork BBQ on the grill</figcaption>
                        </figure>
                        <figure>
                            <Photo photo="lechonBellyRolls" sizes="(min-width: 1024px) 28vw, 46vw" className="aspect-[4/5] w-full" />
                            <figcaption className="mt-2.5 text-[0.88rem] text-ink-3">Lechon belly, rolled with lemongrass</figcaption>
                        </figure>
                    </div>
                    <h3 className="mt-14 label">What regulars order</h3>
                    <FavoritesList className="mt-4" />
                </div>
            </div>
        </section>
    );
}

function Catering() {
    const facts = [
        { term: 'Party tray set', detail: `${PARTY_SET.trays} trays for ${money(PARTY_SET.price)}, plus tax` },
        { term: 'One full tray', detail: `Feeds about ${TRAY_FACTS.feeds}` },
        { term: 'Whole lechon', detail: `${LECHON_SIZES.map((size) => size.weight).join(' or ')}, market price` }
    ];

    return (
        <section aria-labelledby="catering-title" className="bg-paper-2">
            <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
                <figure className="lg:col-span-6">
                    <div className="lg:sticky lg:top-28">
                        <Photo photo="handaanSpread" sizes="(min-width: 1024px) 46vw, 92vw" className="aspect-[3/2] w-full" />
                        <figcaption className="mt-2.5 text-[0.88rem] text-ink-3">A party spread: lechon, fried bangus, kinilaw and pancit</figcaption>
                    </div>
                </figure>
                <div className="lg:col-span-5 lg:col-start-8">
                    <SectionHeading
                        id="catering-title"
                        title="Party trays and whole lechon for your next handaan"
                        intro={
                            <p>
                                {TRAY_DISH_COUNT} dishes by the full or half tray, a 12-tray party set, and whole roast pig. Plan your order here, then call it in and pick it up
                                in Elmhurst.
                            </p>
                        }
                    >
                        <ButtonLink to="/catering">Plan your trays</ButtonLink>
                        <OutLink href={`tel:${site.phone.tel}`}>Call {site.phone.display}</OutLink>
                    </SectionHeading>
                    <dl className="mt-12 border-t border-line">
                        {facts.map((fact) => (
                            <div key={fact.term} className="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                                <dt className="font-semibold">{fact.term}</dt>
                                <dd className="text-ink-2 tabular-nums">{fact.detail}</dd>
                            </div>
                        ))}
                    </dl>
                    <PaskoCallout className="mt-12" />
                </div>
            </div>
        </section>
    );
}

function Padala() {
    return (
        <section aria-labelledby="padala-title" className="on-dark relative isolate overflow-hidden bg-night text-white/78">
            {/* the grocery aisle, softened into texture: the goods families pack into their boxes */}
            <Backdrop photo="grocerySnacks" position="50% 45%" className="scale-110 opacity-[0.3] blur-[4px]" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-night via-night/85 to-night/35" />
            <div className="shell grid gap-14 py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
                <div className="lg:col-span-6">
                    <SectionHeading
                        id="padala-title"
                        title="Balikbayan boxes and money, sent home to the Philippines"
                        intro={
                            <p>
                                For a lot of families, padala is how the story starts. Drop off your balikbayan box or have us pick it up, and send money to family from the
                                counter inside the store.
                            </p>
                        }
                    >
                        <ButtonLink to="/padala">Balikbayan box details</ButtonLink>
                        <OutLink href={`tel:${site.phone.tel}`}>Call for rates</OutLink>
                    </SectionHeading>
                </div>
                <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:col-start-8 lg:self-end">
                    <div className="border-t border-white/25 pt-5">
                        <h3 className="text-[1.6rem]">Balikbayan boxes</h3>
                        <p className="mt-2 leading-relaxed">Drop-off and pick-up with ATLAS Express Padala. Ask us about box sizes, rates and shipping schedules before you pack.</p>
                    </div>
                    <div className="border-t border-white/25 pt-5">
                        <h3 className="text-[1.6rem]">Pera padala</h3>
                        <p className="mt-2 leading-relaxed">
                            Money sent to family in the Philippines from our remittance counter, open <span className="tabular-nums">daily {formatRange(remittanceHours)}</span>.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Grocery() {
    return (
        <section aria-labelledby="grocery-title" className="shell py-20 lg:py-28">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
                {/* the photos stretch to the height of the text beside them. They're absolutely placed
                    inside their cells, so their own proportions never push the rows taller */}
                <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-6">
                    <div className="relative row-span-2 min-h-[30rem]">
                        <Photo photo="grocerySauces" sizes="(min-width: 1024px) 24vw, 46vw" className="absolute inset-0 h-full w-full" />
                    </div>
                    <div className="relative">
                        <Photo photo="grocerySnacks" sizes="(min-width: 1024px) 24vw, 46vw" className="absolute inset-0 h-full w-full" />
                    </div>
                    <div className="relative">
                        <Photo photo="groceryFridge" sizes="(min-width: 1024px) 24vw, 46vw" className="absolute inset-0 h-full w-full" />
                    </div>
                </div>
                <div className="lg:col-span-5 lg:col-start-8 lg:self-center">
                    <SectionHeading
                        id="grocery-title"
                        title="A full Filipino grocery, aisle by aisle"
                        intro={
                            <p>
                                When the store opened in 2014 it was the first Filipino grocery on the south side of Queens Blvd. Come for lunch and leave with the things you
                                can’t find anywhere else.
                            </p>
                        }
                    >
                        <ArrowLink to="/grocery">What’s on the shelves</ArrowLink>
                    </SectionHeading>
                    <ul className="mt-10 border-t border-line">
                        {AISLES.map((aisle) => (
                            <li key={aisle.id} className="grid gap-x-6 gap-y-0.5 border-b border-line-2 py-3 sm:grid-cols-[10.5rem_1fr]">
                                <span className="font-semibold">{aisle.english}</span>
                                <span className="text-ink-3">{aisle.examples.slice(0, 3).join(', ')}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

function Story() {
    return (
        <section aria-labelledby="story-title" className="border-t border-line">
            <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
                <figure className="lg:col-span-5">
                    <Photo photo="elmhurstCounter" sizes="(min-width: 1024px) 38vw, 92vw" className="aspect-[4/5] w-full" />
                    <figcaption className="mt-2.5 text-[0.88rem] text-ink-3">The counter at 89-12 Queens Blvd</figcaption>
                </figure>
                <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
                    <SectionHeading
                        id="story-title"
                        title="“Sariling atin” means “our very own”"
                        intro={
                            <p>
                                Nilo and Rose Concepcion opened their first store in Toms River, New Jersey, in 2007. Seven years later a relative told them about an empty storefront
                                on Queens Blvd, and on April 5, 2014, more than 700 people came through on opening day. The family has been feeding Elmhurst ever since.
                            </p>
                        }
                    >
                        <ArrowLink to="/our-story">Read the family’s story</ArrowLink>
                    </SectionHeading>
                    <blockquote className="mt-12 border-l-2 border-red-600 pl-6">
                        <p className="display text-[1.5rem] leading-snug -indent-[0.42em] sm:text-[1.7rem]">“{ANNIVERSARY_QUOTE.text}”</p>
                        <footer className="mt-3 text-[0.92rem] text-ink-3">{ANNIVERSARY_QUOTE.source}</footer>
                    </blockquote>
                </div>
            </div>
        </section>
    );
}

function Press() {
    return (
        <section aria-labelledby="press-title" className="bg-paper-2">
            <div className="shell grid gap-10 py-20 lg:grid-cols-12 lg:py-24">
                <h2 id="press-title" className="display text-[2.2rem] sm:text-[2.6rem] lg:col-span-4">
                    New York has been writing about us since 2014
                </h2>
                <PressList className="lg:col-span-8" />
            </div>
        </section>
    );
}

function Visit() {
    return (
        <section aria-labelledby="visit-title" className="shell py-20 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                    <SectionHeading
                        id="visit-title"
                        title={
                            <>
                                <span className="whitespace-nowrap">89-12 Queens Blvd</span>, across from Queens{' '}Center
                            </>
                        }
                        intro={<p>On the south side of the boulevard in Elmhurst. Take the M or R train to Woodhaven Blvd and walk a few minutes west.</p>}
                    />
                    <HoursTable className="mt-9" />
                    <p className="mt-4 text-[0.95rem] text-ink-3 tabular-nums">Padala counter: daily {formatRange(remittanceHours)}</p>
                    <p className="mt-8">
                        <OutLink href={`tel:${site.phone.tel}`}>Call {site.phone.display}</OutLink>
                    </p>
                </div>
                <MapFacade className="min-h-[26rem] lg:col-span-7" />
            </div>
        </section>
    );
}

export default function Home() {
    return (
        <>
            <Seo pageId="home" schema={storeSchema()} />
            <Hero />
            <Counter />
            <Catering />
            <Padala />
            <Grocery />
            <Story />
            <Press />
            <Visit />
        </>
    );
}
