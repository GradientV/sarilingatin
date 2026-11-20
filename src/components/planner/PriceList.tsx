// every catering tray with its full and half price. Each price is also a button
// that adds that tray to the list.
import { CATEGORIES, dishesIn, type Dish } from '@/data/menu';
import { money } from '@/lib/format';
import { askItem, trayItem, unitItem, type LineItem } from '@/lib/planner';
import AddButton from './AddButton';
import { usePlanner } from './PlannerContext';

function PriceButton({ label, price, onAdd, describe }: { label: string; price: string; onAdd: () => void; describe: string }) {
    return (
        <AddButton onAdd={onAdd} describe={describe} className="min-w-[6.75rem] px-3 py-1.5">
            <span className="block text-[0.66rem] font-bold tracking-[0.1em] text-ink-3 uppercase">{label}</span>
            <span className="block font-semibold tabular-nums">{price}</span>
        </AddButton>
    );
}

function DishRow({ dish, add }: { dish: Dish; add: (item: LineItem) => void }) {
    const tray = dish.tray;
    if (!tray) return null;

    return (
        <li className="flex flex-col gap-3 border-b border-line-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="min-w-0">
                <p className="font-semibold">
                    {dish.name}
                    {dish.also && <span className="font-normal text-ink-3"> · {dish.also}</span>}
                </p>
                <p className="mt-0.5 text-[0.93rem] leading-relaxed text-ink-3">{dish.description}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
                {tray.unit && typeof tray.full === 'number' && (
                    <>
                        <PriceButton
                            label={tray.unit}
                            price={money(tray.full)}
                            onAdd={() => add(unitItem(dish.id, 1))}
                            describe={`Add one ${dish.name} (${money(tray.full)} ${tray.unit}) to my list`}
                        />
                        {dish.id === 'pork-bbq' && (
                            <PriceButton
                                label="10 sticks"
                                price={money(tray.full * 10)}
                                onAdd={() => add(unitItem(dish.id, 10))}
                                describe={`Add ten ${dish.name} sticks (${money(tray.full * 10)}) to my list`}
                            />
                        )}
                    </>
                )}
                {!tray.unit && typeof tray.full === 'number' && (
                    <PriceButton label="Full" price={money(tray.full)} onAdd={() => add(trayItem(dish.id, 'full'))} describe={`Add a full tray of ${dish.name} (${money(tray.full)}) to my list`} />
                )}
                {!tray.unit && typeof tray.half === 'number' && (
                    <PriceButton label="Half" price={money(tray.half)} onAdd={() => add(trayItem(dish.id, 'half'))} describe={`Add a half tray of ${dish.name} (${money(tray.half)}) to my list`} />
                )}
                {tray.full === 'ask' && (
                    <PriceButton label="Tray" price="Ask us" onAdd={() => add(askItem(dish.id))} describe={`Add a tray of ${dish.name} (price by phone) to my list`} />
                )}
            </div>
        </li>
    );
}

export default function PriceList() {
    const { add } = usePlanner();
    const categories = CATEGORIES.filter((category) => dishesIn(category.id).some((dish) => dish.tray));

    return (
        <section aria-labelledby="price-list-title">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                <h3 id="price-list-title" className="display text-[1.9rem] sm:text-[2.2rem]">
                    Trays by the dish
                </h3>
                <p className="text-[0.95rem] text-ink-3">Full and half trays, before tax</p>
            </div>

            <nav aria-label="Tray categories" className="no-scrollbar -mx-5 mt-5 overflow-x-auto border-y border-line px-5 sm:mx-0 sm:px-0">
                <ul className="flex gap-6">
                    {categories.map((category) => (
                        <li key={category.id} className="shrink-0">
                            <a href={`#trays-${category.id}`} className="block py-3 text-[0.95rem] font-semibold whitespace-nowrap text-ink-3 hover:text-ink hover:underline hover:underline-offset-4">
                                {category.english}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="mt-8 space-y-12">
                {categories.map((category) => (
                    <div key={category.id} id={`trays-${category.id}`} className="scroll-mt-28">
                        <h4 className="border-b border-line pb-2.5 text-[1.6rem]">{category.english}</h4>
                        <ul>
                            {dishesIn(category.id).map((dish) => (
                                <DishRow key={dish.id} dish={dish} add={add} />
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
