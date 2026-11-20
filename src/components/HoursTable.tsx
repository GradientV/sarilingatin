import { useStoreStatus } from '@/hooks/useStoreStatus';
import { hours } from '@/data/site';
import { cn } from '@/lib/cn';
import { formatRange } from '@/lib/hours';

/** the week's hours, one row a day. Today's row is marked once the page knows what day it is */
export default function HoursTable({ className }: { className?: string }) {
    const status = useStoreStatus();

    return (
        <table className={cn('w-full text-left text-[1rem]', className)}>
            <caption className="sr-only">Store hours</caption>
            <tbody>
                {hours.map((entry, index) => {
                    const isToday = status?.todayIndex === index;
                    return (
                        <tr key={entry.day} className={cn('border-b border-line-2 last:border-0 [.on-dark_&]:border-white/12', isToday && 'font-semibold')}>
                            <th scope="row" className="py-2.5 pr-4 font-[inherit]">
                                {entry.day}
                                {isToday && <span className="ml-2.5 text-[0.7rem] font-bold tracking-[0.14em] text-red-600 uppercase [.on-dark_&]:text-red-300">Today</span>}
                            </th>
                            <td className="py-2.5 text-right tabular-nums">{formatRange(entry)}</td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
}
