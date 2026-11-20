// "My list": what's been added, quantities, the estimated subtotal, and the ways to
// place the order (call, or copy the list first). While the saved list is being read
// back it says so, instead of flashing "nothing yet".
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { buttonClasses } from '@/components/ui/Button';
import { TRAY_FACTS } from '@/data/menu';
import { site } from '@/data/site';
import { cn } from '@/lib/cn';
import { moneyExact } from '@/lib/format';
import { MAX_QTY, lineLabel, orderText, partyLines, priceNote } from '@/lib/planner';
import { usePlanner } from './PlannerContext';

async function copyToClipboard(text: string): Promise<boolean> {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        // older browsers / blocked clipboard: fall back to a hidden textarea
        try {
            const area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            const ok = document.execCommand('copy');
            area.remove();
            return ok;
        } catch {
            return false;
        }
    }
}

const stepButton = 'grid h-9 w-9 place-items-center text-lg leading-none text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink';

type Props = {
    className?: string;
    /** shown at the right of the header instead of the item count (the dialog's close button) */
    headerAction?: ReactNode;
};

export default function PlannerSummary({ className, headerAction }: Props) {
    const { items, count, subtotal, hasPhoneQuotes, ready, lastAdded, setQty, remove, clear } = usePlanner();
    const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle');
    const listRef = useRef<HTMLUListElement>(null);

    // when something is added, scroll the list (not the page) so its row is in view while it lights up
    useEffect(() => {
        const list = listRef.current;
        if (!lastAdded.n || !list) return;
        const row = [...list.children].find((child): child is HTMLElement => child instanceof HTMLElement && child.dataset.key === lastAdded.key);
        if (!row) return;
        const top = row.offsetTop;
        const bottom = top + row.offsetHeight;
        if (top < list.scrollTop) list.scrollTo({ top, behavior: 'smooth' });
        else if (bottom > list.scrollTop + list.clientHeight) list.scrollTo({ top: bottom - list.clientHeight, behavior: 'smooth' });
    }, [lastAdded]);

    async function copy() {
        const ok = await copyToClipboard(orderText(items));
        setCopied(ok ? 'done' : 'failed');
        window.setTimeout(() => setCopied('idle'), 2500);
    }

    return (
        <div className={cn('border border-line bg-white', className)}>
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
                <h3 className="display text-[1.6rem]">My list</h3>
                {headerAction ??
                    (items.length > 0 && (
                        <span className="text-[0.9rem] text-ink-3 tabular-nums">
                            {count} item{count === 1 ? '' : 's'}
                        </span>
                    ))}
            </div>

            {!ready ? (
                <output className="block space-y-3 px-5 py-7">
                    <span className="sr-only">Loading your saved list</span>
                    <span aria-hidden="true" className="block h-4 w-3/4 animate-pulse bg-paper-2" />
                    <span aria-hidden="true" className="block h-4 w-1/2 animate-pulse bg-paper-2" />
                </output>
            ) : items.length === 0 ? (
                <div className="px-5 py-7">
                    <p className="font-semibold">Nothing on your list yet.</p>
                    <p className="mt-1.5 text-[0.93rem] leading-relaxed text-ink-3">Add trays, the party set or a lechon, and they’ll show up here with an estimated total.</p>
                </div>
            ) : (
                <>
                    <ul ref={listRef} className="relative max-h-[46vh] overflow-y-auto lg:max-h-[34vh]">
                        {items.map((item) => (
                            <li
                                key={lastAdded.key === item.key ? `${item.key}:${lastAdded.n}` : item.key}
                                data-key={item.key}
                                className={cn('border-b border-line-2 px-5 py-4 last:border-0', lastAdded.key === item.key && lastAdded.n > 0 && 'animate-highlight')}
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <p className="leading-snug font-semibold">{lineLabel(item)}</p>
                                    <span className="shrink-0 text-[0.95rem] font-semibold tabular-nums">{priceNote(item)}</span>
                                </div>
                                {item.kind === 'party' && (
                                    <ul className="mt-1.5 space-y-0.5 text-[0.82rem] leading-snug text-ink-3">
                                        {partyLines(item.picks).map((line) => (
                                            <li key={line}>{line}</li>
                                        ))}
                                    </ul>
                                )}
                                <div className="mt-3 flex items-center justify-between gap-3">
                                    <div className="flex items-center border border-line">
                                        <button type="button" onClick={() => setQty(item.key, item.qty - 1)} className={stepButton} aria-label={`One fewer: ${lineLabel(item)}`}>
                                            <span aria-hidden="true">−</span>
                                        </button>
                                        <input
                                            type="number"
                                            inputMode="numeric"
                                            min={1}
                                            max={MAX_QTY}
                                            value={item.qty}
                                            onChange={(event) => {
                                                const next = Number(event.target.value);
                                                if (Number.isFinite(next) && next >= 1) setQty(item.key, next);
                                            }}
                                            aria-label={`Quantity: ${lineLabel(item)}`}
                                            className="h-9 w-12 [appearance:textfield] border-x border-line bg-white text-center text-[0.95rem] font-semibold tabular-nums [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                        />
                                        <button type="button" onClick={() => setQty(item.key, item.qty + 1)} className={stepButton} aria-label={`One more: ${lineLabel(item)}`}>
                                            <span aria-hidden="true">+</span>
                                        </button>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => remove(item.key)}
                                        className="text-[0.9rem] text-ink-3 underline underline-offset-4 hover:text-red-600"
                                        aria-label={`Remove ${lineLabel(item)}`}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="border-t border-line bg-paper px-5 py-4">
                        <div className="flex items-baseline justify-between gap-3">
                            <span className="font-semibold">
                                Estimated subtotal
                                <span className="block text-[0.82rem] font-normal text-ink-3">Before tax</span>
                            </span>
                            <span className="display text-[1.9rem] tabular-nums">{moneyExact(subtotal)}</span>
                        </div>
                        {hasPhoneQuotes && <p className="mt-2 text-[0.82rem] text-ink-3">Plus the items marked “market price” or “price by phone,” quoted when you call.</p>}
                    </div>
                </>
            )}

            <div className="space-y-3 border-t border-line px-5 py-5">
                <a href={`tel:${site.phone.tel}`} className={buttonClasses({ className: 'w-full' })}>
                    Call to order: {site.phone.display}
                </a>
                {ready && items.length > 0 && (
                    <div className="flex gap-2">
                        <button type="button" onClick={copy} className={buttonClasses({ variant: 'outline', size: 'sm', className: 'flex-1' })}>
                            {copied === 'done' ? 'Copied' : copied === 'failed' ? 'Couldn’t copy' : 'Copy my list'}
                        </button>
                        <button type="button" onClick={clear} className={buttonClasses({ variant: 'outline', size: 'sm' })}>
                            Clear
                        </button>
                    </div>
                )}
                <p className="text-[0.82rem] leading-relaxed text-ink-3">
                    This list stays on your device and isn’t sent to us. Orders are placed by phone (or fax at {site.fax.display}); we’ll confirm what’s available, your pickup time
                    and the final total. {TRAY_FACTS.note}
                </p>
            </div>
        </div>
    );
}
