// "Open now · until 8 PM", in words only. Before the page hydrates (and in the
// prerendered HTML) it shows the regular hours, so nothing ever shows a stale open/closed.
import { useStoreStatus } from '@/hooks/useStoreStatus';
import { cn } from '@/lib/cn';
import { hoursSummary } from '@/lib/hours';

export default function StoreStatus({ className }: { className?: string }) {
    const status = useStoreStatus();

    if (!status) return <span className={cn('tabular-nums', className)}>Open {hoursSummary.replace('Daily', 'daily,')}</span>;

    return (
        <span className={cn('tabular-nums', className)}>
            <strong className="font-semibold">{status.label}</strong>
            {status.detail && <> · {status.detail}</>}
        </span>
    );
}
