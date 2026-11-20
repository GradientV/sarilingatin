// Filipino Christmas starts in September. From Sept 1 through Jan 6 (Three Kings)
// this note asks people to book their Noche Buena trays early; the rest of the year
// it's a general note about party orders.
//
// the prerendered HTML and the browser's first pass always show the general version,
// then it switches once the page knows today's date, so hydration always matches.
import { ArrowLink, OutLink } from '@/components/ui/Arrow';
import { useHydrated } from '@/hooks/useHydrated';
import { site } from '@/data/site';
import { cn } from '@/lib/cn';
import { isPaskoSeason } from '@/lib/hours';

type Props = { className?: string; showPlanLink?: boolean };

export default function PaskoCallout({ className, showPlanLink = true }: Props) {
    const hydrated = useHydrated();
    const pasko = hydrated && isPaskoSeason();

    const copy = pasko
        ? {
              title: 'Book your Noche Buena trays early',
              body: 'Christmas starts in September back home, and so do our holiday orders. Lechon, kare-kare, pancit and fruit salad for Noche Buena and Media Noche: call ahead while there’s still room on the calendar.'
          }
        : {
              title: 'Birthdays, baptisms, fiestas and graduations',
              body: 'Whatever the occasion, there’s a tray for it: lechon, pancit for long life and dessert for the titas. Call ahead so everything is ready for your celebration.'
          };

    return (
        <aside className={cn('border-l-2 border-red-600 pl-6 sm:pl-8 [.on-dark_&]:border-red-300', className)}>
            <h3 key={copy.title} className="display animate-fade text-[1.65rem] sm:text-[1.9rem]">
                {copy.title}
            </h3>
            <p className="mt-2.5 max-w-2xl leading-relaxed text-ink-2 [.on-dark_&]:text-white/75">{copy.body}</p>
            <div className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
                <OutLink href={`tel:${site.phone.tel}`}>Call {site.phone.display}</OutLink>
                {showPlanLink && <ArrowLink to="/catering#plan">Plan your trays</ArrowLink>}
            </div>
        </aside>
    );
}
