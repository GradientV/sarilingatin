import HoursTable from '@/components/HoursTable';
import MapFacade from '@/components/MapFacade';
import PageHero from '@/components/PageHero';
import Seo from '@/components/Seo';
import SisterStores from '@/components/SisterStores';
import StoreStatus from '@/components/StoreStatus';
import { OutLink } from '@/components/ui/Arrow';
import { ButtonAnchor } from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import { remittanceHours, site } from '@/data/site';
import { formatRange } from '@/lib/hours';
import { storeSchema } from '@/lib/schema';

const FAQ = [
    {
        q: 'Can I order ahead?',
        a: `Yes. Call ${site.phone.display} and we’ll have it ready. For party trays and lechon, see the catering page and give us as much notice as you can.`
    },
    { q: 'Do you take cards?', a: `${site.payment}.` },
    { q: 'Can I eat there?', a: 'Yes. Order at the turo-turo counter and eat in, or take it to go.' },
    { q: 'Do you cater?', a: 'Every kind of party: full and half trays, the 12-tray party set and whole lechon. Plan your order on the catering page, then call us.' },
    {
        q: 'Can I send a balikbayan box from here?',
        a: `Yes. Drop it off at the store or call to schedule a pick-up. Money remittance is at the padala counter, daily ${formatRange(remittanceHours)}.`
    }
];

export default function Visit() {
    return (
        <>
            <Seo pageId="visit" schema={storeSchema()} />
            <PageHero
                photo="elmhurstCounter"
                title="Visit us at 89-12 Queens Blvd"
                intro={<p>On the south side of Queens Boulevard in Elmhurst, across from Queens Center mall. Open every day.</p>}
            >
                <ButtonAnchor href={site.links.directions} size="lg">
                    Get directions
                </ButtonAnchor>
                <OutLink href={`tel:${site.phone.tel}`}>Call {site.phone.display}</OutLink>
            </PageHero>

            <section aria-label="Hours and contact" className="shell py-20 lg:py-24">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
                    <div className="border-t-2 border-ink pt-5">
                        <h2 className="text-[1.6rem]">Hours</h2>
                        <p className="mt-2 text-ink-2">
                            <StoreStatus />
                        </p>
                        <HoursTable className="mt-4" />
                        <p className="mt-4 text-[0.95rem] text-ink-3 tabular-nums">Padala counter: daily {formatRange(remittanceHours)}</p>
                    </div>

                    <div className="border-t-2 border-ink pt-5">
                        <h2 className="text-[1.6rem]">Call or message</h2>
                        <p className="mt-3">
                            <a href={`tel:${site.phone.tel}`} className="display text-[1.9rem] tabular-nums hover:text-red-600">
                                {site.phone.display}
                            </a>
                        </p>
                        <p className="mt-2 text-ink-2 tabular-nums">Fax {site.fax.display}, for catering orders</p>
                        <p className="mt-5">
                            <OutLink href={site.facebook}>Message us on Facebook</OutLink>
                        </p>
                    </div>

                    <div className="border-t-2 border-ink pt-5">
                        <h2 className="text-[1.6rem]">Getting here</h2>
                        <dl className="mt-3 space-y-3 text-ink-2">
                            <div>
                                <dt className="label">Address</dt>
                                <dd className="mt-1">
                                    {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
                                </dd>
                            </div>
                            {site.transit.map((entry) => (
                                <div key={entry.mode}>
                                    <dt className="label">{entry.mode}</dt>
                                    <dd className="mt-1">{entry.detail}</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                            <OutLink href={site.links.googleMaps}>Google Maps</OutLink>
                            <OutLink href={site.links.appleMaps}>Apple Maps</OutLink>
                        </p>
                    </div>
                </div>

                <MapFacade className="mt-14 min-h-[24rem]" />
            </section>

            <section aria-labelledby="faq-title" className="bg-paper-2">
                <div className="shell grid gap-10 py-20 lg:grid-cols-12 lg:py-24">
                    <h2 id="faq-title" className="display text-[2.3rem] sm:text-[2.85rem] lg:col-span-4">
                        Questions people ask before they visit
                    </h2>
                    <div className="border-t border-line lg:col-span-7 lg:col-start-6">
                        {FAQ.map((item) => (
                            <details key={item.q} className="group border-b border-line">
                                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                                    <span className="font-display text-[1.35rem] leading-snug">{item.q}</span>
                                    <span aria-hidden="true" className="text-[1.5rem] leading-none text-ink-3 transition-transform duration-200 group-open:rotate-45">
                                        +
                                    </span>
                                </summary>
                                <p className="animate-fade pb-6 text-[1.05rem] leading-relaxed text-ink-2">{item.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section aria-labelledby="sister-title" className="shell py-20 lg:py-28">
                <SectionHeading
                    id="sister-title"
                    title="Our other stores in Queens and New Jersey"
                    intro={<p>Not near Elmhurst? The Sariling Atin family runs stores in Queens and New Jersey too.</p>}
                />
                <SisterStores className="mt-12" />
            </section>
        </>
    );
}
