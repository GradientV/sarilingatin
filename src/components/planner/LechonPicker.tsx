import Photo from '@/components/ui/Photo';
import { LECHON_SIZES } from '@/data/menu';
import { lechonItem } from '@/lib/planner';
import AddButton from './AddButton';
import { usePlanner } from './PlannerContext';

/** whole roast pig: priced by the market on the day you order */
export default function LechonPicker() {
    const { add } = usePlanner();

    return (
        <section aria-labelledby="lechon-title" className="grid border border-line bg-white md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <Photo photo="lechonWhole" sizes="(min-width: 768px) 30vw, 92vw" className="h-72 w-full md:h-full" />
            <div className="px-6 py-7 sm:px-8">
                <h3 id="lechon-title" className="display text-[1.9rem] sm:text-[2.2rem]">
                    Whole lechon
                </h3>
                <p className="mt-3 leading-relaxed text-ink-2">
                    The centerpiece of a Filipino party: a whole roast pig with crackling skin, ordered separately from the trays. Lechon is priced at market rate, so we’ll
                    quote it when you call.
                </p>
                <ul className="mt-6 border-t border-line-2">
                    {LECHON_SIZES.map((size) => (
                        <li key={size.id} className="flex items-center justify-between gap-4 border-b border-line-2 py-4">
                            <div>
                                <p className="font-semibold">{size.label}</p>
                                <p className="text-[0.93rem] text-ink-3 tabular-nums">{size.weight}, market price</p>
                            </div>
                            <AddButton
                                onAdd={() => add(lechonItem(size.id))}
                                describe={`Add a ${size.label.toLowerCase()} lechon (${size.weight}) to my list`}
                                className="min-h-10 min-w-[7.5rem] px-4 py-2 text-[0.9rem] font-semibold"
                            >
                                <span className="text-center">Add to list</span>
                            </AddButton>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
