// the map only loads when someone asks for it. Until then nothing is requested from
// Google: faster pages, and no third-party cookies for people who don't need a map.
// While Google's map is on its way, the panel says so instead of sitting blank.
import { useState } from 'react';
import { OutLink } from '@/components/ui/Arrow';
import { buttonClasses } from '@/components/ui/Button';
import { site } from '@/data/site';
import { cn } from '@/lib/cn';

type State = 'idle' | 'loading' | 'ready';

export default function MapFacade({ className }: { className?: string }) {
    const [state, setState] = useState<State>('idle');

    return (
        <div className={cn('relative overflow-hidden border border-line bg-paper-2', className)}>
            {state !== 'idle' && (
                <iframe
                    title="Map of Sariling Atin at 89-12 Queens Blvd, Elmhurst"
                    src={site.links.mapEmbed}
                    onLoad={() => setState('ready')}
                    className={cn('absolute inset-0 h-full w-full transition-opacity duration-300', state === 'ready' ? 'opacity-100' : 'opacity-0')}
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                />
            )}

            {state === 'loading' && (
                <output className="absolute inset-0 grid place-items-center text-[0.95rem] text-ink-3">
                    <span className="animate-pulse">Loading the map…</span>
                </output>
            )}

            {state === 'idle' && (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                    <p className="max-w-sm leading-relaxed text-ink-2">
                        The map stays off until you ask for it, so Google doesn’t load on every visit.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <button type="button" onClick={() => setState('loading')} className={buttonClasses({ variant: 'outline', size: 'sm' })}>
                            Show the map
                        </button>
                        <a href={site.links.directions} target="_blank" rel="noreferrer" className={buttonClasses({ size: 'sm' })}>
                            Get directions
                        </a>
                    </div>
                    <p className="mt-5 text-[0.85rem] text-ink-3">
                        Google has its own <OutLink href="https://policies.google.com/privacy">privacy policy</OutLink>.
                    </p>
                </div>
            )}
        </div>
    );
}
