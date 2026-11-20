// the dishes regulars and reviewers mention most (FAVORITE_IDS in src/data/menu.ts),
// set like a printed menu: the name, what else it's called, and a line about it.
import { FAVORITE_IDS, dishById, type Dish } from '@/data/menu';
import { cn } from '@/lib/cn';

export default function FavoritesList({ className }: { className?: string }) {
    const dishes = FAVORITE_IDS.map(dishById).filter((dish): dish is Dish => Boolean(dish));

    return (
        <ul className={cn('grid gap-x-10 border-t border-line sm:grid-cols-2 [.on-dark_&]:border-white/20', className)}>
            {dishes.map((dish) => (
                <li key={dish.id} className="border-b border-line-2 py-5 [.on-dark_&]:border-white/12">
                    <h3 className="text-[1.4rem] leading-tight">{dish.name}</h3>
                    {dish.also && <p className="mt-1 text-[0.9rem] text-ink-3 [.on-dark_&]:text-white/60">{dish.also}</p>}
                    <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-2 [.on-dark_&]:text-white/75">{dish.description}</p>
                </li>
            ))}
        </ul>
    );
}
