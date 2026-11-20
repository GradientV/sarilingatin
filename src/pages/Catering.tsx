import PageHero from '@/components/PageHero';
import PaskoCallout from '@/components/PaskoCallout';
import LechonPicker from '@/components/planner/LechonPicker';
import MobilePlannerBar from '@/components/planner/MobilePlannerBar';
import PartySetPicker from '@/components/planner/PartySetPicker';
import PlannerAnnouncer from '@/components/planner/PlannerAnnouncer';
import { PlannerProvider } from '@/components/planner/PlannerContext';
import PlannerSummary from '@/components/planner/PlannerSummary';
import PriceList from '@/components/planner/PriceList';
import Seo from '@/components/Seo';
import { OutLink } from '@/components/ui/Arrow';
import { ButtonAnchor } from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import { TRAY_FACTS } from '@/data/menu';
import { site } from '@/data/site';
import { storeSchema } from '@/lib/schema';

const BASICS = [
    { term: 'Tray size', detail: TRAY_FACTS.size },
    { term: 'Full tray', detail: `Feeds about ${TRAY_FACTS.feeds}` },
    { term: 'Half tray', detail: 'Most dishes, for smaller get-togethers' },
    { term: 'Pickup', detail: `${site.address.street}, ${site.address.city}` },
    { term: 'Prices', detail: 'Subject to change; confirmed when you call' }
];

export default function Catering() {
    return (
        <PlannerProvider>
            <Seo pageId="catering" schema={storeSchema()} />
            <PageHero
                photo="handaanSpread"
                title="Party trays and whole lechon, ready for pickup"
                intro={
                    <p>
                        Birthdays, baptisms, debuts, graduations, fiestas and Noche Buena. Order any of more than 70 dishes by the full or half tray, choose the 12-tray party set,
                        or make it a fiesta with a whole lechon.
                    </p>
                }
            >
                <ButtonAnchor href="#plan" size="lg">
                    Plan your order
                </ButtonAnchor>
                <OutLink href={`tel:${site.phone.tel}`}>Call {site.phone.display}</OutLink>
            </PageHero>

            <section aria-labelledby="basics-title" className="shell py-16 lg:py-20">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-6">
                        <h2 id="basics-title" className="display text-[2rem] sm:text-[2.3rem]">
                            One tray size, two portions
                        </h2>
                        <dl className="mt-6 border-t border-line">
                            {BASICS.map((fact) => (
                                <div key={fact.term} className="grid gap-1 border-b border-line-2 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                                    <dt className="font-semibold">{fact.term}</dt>
                                    <dd className="text-ink-2 tabular-nums">{fact.detail}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <PaskoCallout showPlanLink={false} className="self-center lg:col-span-5 lg:col-start-8" />
                </div>
            </section>

            <section id="plan" aria-labelledby="plan-title" className="scroll-mt-20 border-t border-line bg-paper-2">
                <div className="shell py-16 lg:py-24">
                    <SectionHeading
                        id="plan-title"
                        title="Plan your order, then call it in"
                        intro={
                            <p>
                                Add trays, the party set or a lechon to your list and watch the estimate add up. The list stays on this device; nothing is sent. When it looks right,
                                call {site.phone.display} (or fax {site.fax.display}) and we’ll confirm what’s available, your pickup time and the final price. The more notice the
                                better, especially for lechon and anything around the holidays.
                            </p>
                        }
                        className="max-w-3xl"
                    />

                    {/* grid-cols-1 = minmax(0, 1fr): without it the column grows to fit the sideways-scrolling link row on phones */}
                    <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start xl:gap-14">
                        <div className="min-w-0 space-y-14 pb-24 lg:pb-0">
                            <PartySetPicker />
                            <LechonPicker />
                            <PriceList />
                        </div>
                        {/* the list follows you down the page; on short screens it scrolls on its own */}
                        <aside aria-label="My catering list" className="hidden lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
                            <PlannerSummary />
                        </aside>
                    </div>
                </div>
            </section>

            <MobilePlannerBar />
            <PlannerAnnouncer />
        </PlannerProvider>
    );
}
