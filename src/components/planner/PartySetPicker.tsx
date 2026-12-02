// the 12-tray party set (price in PARTY_SET, src/data/menu.ts). The store's rule: you choose only from
// this set, no swaps, so the picker only offers the options on their menu.
import { useId, useState } from 'react';
import { buttonClasses } from '@/components/ui/Button';
import { PARTY_SET, type PartySlotId } from '@/data/menu';
import { cn } from '@/lib/cn';
import { money } from '@/lib/format';
import { partyItem, type PartyPicks } from '@/lib/planner';
import { usePlanner } from './PlannerContext';

type Picks = Record<PartySlotId, string[]>;

const emptyPicks = (): Picks =>
    Object.fromEntries(PARTY_SET.slots.map((slot) => [slot.id, Array.from({ length: slot.count }, () => '')])) as Picks;

export default function PartySetPicker() {
    const { add } = usePlanner();
    const [picks, setPicks] = useState<Picks>(emptyPicks);
    const [justAdded, setJustAdded] = useState(false);
    const baseId = useId();

    const chosen = Object.values(picks).flat().filter(Boolean).length;
    const complete = chosen === PARTY_SET.trays;

    function choose(slot: PartySlotId, index: number, value: string) {
        setJustAdded(false);
        setPicks((current) => ({ ...current, [slot]: current[slot].map((old, i) => (i === index ? value : old)) }));
    }

    function addSet() {
        if (!complete) return;
        add(partyItem(picks as PartyPicks));
        setPicks(emptyPicks());
        setJustAdded(true);
    }

    return (
        <section aria-labelledby={`${baseId}-title`} className="border border-line bg-white">
            <div className="border-b border-line px-6 py-7 sm:px-8">
                <h3 id={`${baseId}-title`} className="display text-[1.9rem] sm:text-[2.2rem]">
                    The party set: {PARTY_SET.trays} trays for {money(PARTY_SET.price)}
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">
                    Plus tax. One beef, one chicken, one pork, one seafood, one vegetable and one appetizer, with two noodles, two desserts and two rice, chosen from the list
                    below. Swaps aren’t available on the set; order those trays separately.
                </p>
            </div>

            <div className="px-6 py-7 sm:px-8">
                <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                    {PARTY_SET.slots.map((slot) =>
                        picks[slot.id].map((value, index) => {
                            const id = `${baseId}-${slot.id}-${index}`;
                            return (
                                <div key={id}>
                                    <label htmlFor={id} className="text-[0.92rem] font-semibold text-ink">
                                        {slot.label}
                                        {slot.count > 1 ? ` ${index + 1}` : ''}
                                    </label>
                                    <select
                                        id={id}
                                        value={value}
                                        onChange={(event) => choose(slot.id, index, event.target.value)}
                                        className={cn(
                                            'mt-1.5 w-full rounded-[var(--radius-ui)] border bg-white px-3 py-2.5 text-[0.98rem] transition-colors',
                                            value ? 'border-ink/55 text-ink' : 'border-line text-ink-3'
                                        )}
                                    >
                                        <option value="">Choose {slot.label.toLowerCase()}</option>
                                        {slot.options.map((option) => (
                                            <option key={option} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            );
                        })
                    )}
                </div>

                <div className="mt-8">
                    <div className="flex items-baseline justify-between gap-4 text-[0.95rem]">
                        <span className="font-semibold tabular-nums">
                            {chosen} of {PARTY_SET.trays} trays chosen
                        </span>
                        {chosen > 0 && (
                            <button type="button" onClick={() => setPicks(emptyPicks())} className="text-ink-3 underline underline-offset-4 hover:text-red-600">
                                Start over
                            </button>
                        )}
                    </div>
                    <div className="mt-2.5 h-1 bg-line-2" aria-hidden="true">
                        <div className="h-full bg-red-600 transition-[width] duration-300" style={{ width: `${(chosen / PARTY_SET.trays) * 100}%` }} />
                    </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <button type="button" onClick={addSet} disabled={!complete} className={buttonClasses({ size: 'lg' })}>
                        Add the set to my list
                    </button>
                    {justAdded ? (
                        <p className="animate-rise font-semibold text-ink">Added. The set and your picks are on your list.</p>
                    ) : (
                        !complete && (
                            <p className="text-[0.95rem] text-ink-3">
                                Choose all {PARTY_SET.trays} trays to add the set.
                            </p>
                        )
                    )}
                </div>
            </div>
        </section>
    );
}
