import PageHero from '@/components/PageHero';
import Seo from '@/components/Seo';
import { OutLink } from '@/components/ui/Arrow';
import { ButtonAnchor } from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import SectionHeading from '@/components/ui/SectionHeading';
import { useHydrated } from '@/hooks/useHydrated';
import { remittanceHours, site } from '@/data/site';
import { SISTER_STORES } from '@/data/story';
import { formatRange, isWithin } from '@/lib/hours';
import { storeSchema } from '@/lib/schema';

/** "Open now" for the padala counter, in words, once the page knows the time */
function CounterStatus() {
    const hydrated = useHydrated();
    const hours = `daily ${formatRange(remittanceHours)}`;
    if (!hydrated) return <span className="tabular-nums">Open {hours}</span>;
    const open = isWithin(remittanceHours.open, remittanceHours.close);
    return (
        <span className="tabular-nums">
            <strong className="font-semibold">{open ? 'Open now' : 'Closed now'}</strong> · {hours}
        </span>
    );
}

const BEFORE_YOU_PACK = [
    'Call us for current box sizes and rates.',
    'Ask what can and can’t be shipped, so nothing gets held up.',
    'Have the full delivery address and a contact number in the Philippines ready.',
    `Drop the box off at ${site.address.street}, or call to schedule a pick-up.`
];

export default function Padala() {
    const woodside = SISTER_STORES.find((store) => store.area.startsWith('Woodside'));

    return (
        <>
            <Seo pageId="padala" schema={storeSchema()} />
            <PageHero
                backdrop="woodsideStorefront"
                title={'Balikbayan boxes and pera padala to the Philippines'}
                intro={
                    <p>
                        Money for the family and a balikbayan box for the holidays: send both home from Elmhurst, with people who have been doing padala for their own family for
                        years.
                    </p>
                }
            >
                <ButtonAnchor href={`tel:${site.phone.tel}`} size="lg">
                    Call {site.phone.display}
                </ButtonAnchor>
                <OutLink href="#boxes">How boxes work</OutLink>
            </PageHero>

            <section aria-label="Padala services" className="shell grid gap-14 py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
                <article id="boxes" aria-labelledby="boxes-title" className="scroll-mt-28 border-t-2 border-ink pt-6">
                    <h2 id="boxes-title" className="display text-[2.2rem] sm:text-[2.6rem]">
                        Balikbayan boxes
                    </h2>
                    <p className="mt-4 text-[1.08rem] leading-relaxed text-ink-2">
                        Sariling Atin handles balikbayan box drop-off and pick-up with ATLAS Express Padala. Bring your packed box to the store, or call to schedule a pick-up. Ask
                        us about box sizes, current rates and shipping schedules before you pack.
                    </p>
                    <dl className="mt-6 border-t border-line-2">
                        <div className="grid gap-1 border-b border-line-2 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                            <dt className="font-semibold">Drop-off</dt>
                            <dd className="text-ink-2">
                                Bring your packed box to {site.address.street}, {site.address.city}
                            </dd>
                        </div>
                        <div className="grid gap-1 border-b border-line-2 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                            <dt className="font-semibold">Pick-up</dt>
                            <dd className="text-ink-2">
                                Call <span className="tabular-nums">{site.phone.display}</span> to schedule
                            </dd>
                        </div>
                    </dl>
                </article>

                <article aria-labelledby="remit-title" className="border-t-2 border-ink pt-6">
                    <h2 id="remit-title" className="display text-[2.2rem] sm:text-[2.6rem]">
                        Pera padala
                    </h2>
                    <p className="mt-4 text-[1.08rem] leading-relaxed text-ink-2">
                        Stop by the remittance counter inside the store and we’ll walk you through sending money to family back home. Rates, fees and payout options are
                        confirmed at the counter when you send.
                    </p>
                    <dl className="mt-6 border-t border-line-2">
                        <div className="grid gap-1 border-b border-line-2 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                            <dt className="font-semibold">Counter hours</dt>
                            <dd className="text-ink-2">
                                <CounterStatus />
                            </dd>
                        </div>
                        <div className="grid gap-1 border-b border-line-2 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                            <dt className="font-semibold">Where</dt>
                            <dd className="text-ink-2">Inside the store at {site.address.street}</dd>
                        </div>
                    </dl>
                </article>
            </section>

            <section aria-labelledby="balikbayan-title" className="bg-paper-2">
                <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
                    <SectionHeading
                        id="balikbayan-title"
                        title="What’s a balikbayan box?"
                        className="lg:col-span-6"
                        intro={
                            <p>
                                A balikbayan is a Filipino coming back home, and the balikbayan box is what they send ahead: a big cardboard box packed to the flaps with chocolates,
                                canned goods, clothes, shoes and gifts for everyone. Families fill them slowly for months, and opening one back home is an event.
                            </p>
                        }
                    />
                    <div className="lg:col-span-5 lg:col-start-8">
                        <h3 className="text-[1.6rem]">Before you pack</h3>
                        <ul className="mt-4 border-t border-line">
                            {BEFORE_YOU_PACK.map((step) => (
                                <li key={step} className="border-b border-line py-3.5 leading-relaxed text-ink-2">
                                    {step}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {woodside && (
                <section aria-labelledby="woodside-title" className="shell grid gap-10 py-20 md:grid-cols-12 md:items-center lg:py-24">
                    {woodside.photo && <Photo photo={woodside.photo} sizes="(min-width: 768px) 32vw, 92vw" className="aspect-[4/3] w-full md:col-span-5" />}
                    <div className="md:col-span-6 md:col-start-7">
                        <h2 id="woodside-title" className="display text-[2rem] sm:text-[2.3rem]">
                            Closer to Roosevelt Avenue?
                        </h2>
                        <p className="mt-3 text-[1.08rem] leading-relaxed text-ink-2">
                            Our Woodside branch at {woodside.address} also takes balikbayan boxes and padala. It’s near Jollibee and Red Ribbon.
                        </p>
                    </div>
                </section>
            )}
        </>
    );
}
