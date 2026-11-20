// on phones and tablets the list can't sit beside the menu, so a bar pinned to the
// bottom of the screen shows the running total and opens the full list in a dialog.
// The native <dialog> handles focus, Escape and the backdrop for us.
import { useRef } from 'react';
import { X } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';
import { moneyExact } from '@/lib/format';
import { usePlanner } from './PlannerContext';
import PlannerSummary from './PlannerSummary';

export default function MobilePlannerBar() {
    const { items, count, subtotal } = usePlanner();
    const dialog = useRef<HTMLDialogElement>(null);

    return (
        <>
            {items.length > 0 && (
                <div className="fixed inset-x-0 bottom-0 z-30 animate-rise border-t border-line bg-paper/95 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
                    <div className="shell flex items-center justify-between gap-3">
                        <p className="text-[0.92rem] leading-tight">
                            <span className="block font-semibold">
                                My list · {count} item{count === 1 ? '' : 's'}
                            </span>
                            <span className="text-ink-3 tabular-nums">{moneyExact(subtotal)} before tax, estimated</span>
                        </p>
                        <button type="button" onClick={() => dialog.current?.showModal()} className={buttonClasses({ size: 'sm' })}>
                            View list
                        </button>
                    </div>
                </div>
            )}

            {/* Escape and the close button handle keyboards; the click below only adds "tap outside to close" for pointers */}
            {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
            <dialog
                ref={dialog}
                aria-label="My catering list"
                className="m-auto w-[min(100%-1.5rem,28rem)] bg-transparent p-0 backdrop:bg-night/70"
                onClick={(event) => {
                    // a click on the backdrop (the dialog element itself) closes it
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
            >
                <PlannerSummary
                    headerAction={
                        <button type="button" onClick={() => dialog.current?.close()} aria-label="Close my list" className="-mr-2 grid h-10 w-10 shrink-0 place-items-center text-ink">
                            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                    }
                />
            </dialog>
        </>
    );
}
