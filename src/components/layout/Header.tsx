// the top of every page: a thin charcoal bar with today's hours, the address and the
// phone number, then the wordmark, the menu and one button (Order trays) on paper.
// Wide screens get the full menu; smaller ones open it in a full-screen panel.
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/brand/Logo';
import StoreStatus from '@/components/StoreStatus';
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button';
import FacebookIcon from '@/components/ui/FacebookIcon';
import { nav, site } from '@/data/site';
import { cn } from '@/lib/cn';

function TopBar() {
    return (
        <div className="bg-night text-[0.84rem] text-white/72">
            <div className="shell flex h-10 items-center justify-between gap-4">
                <Link to="/visit" className="truncate hover:text-white">
                    <StoreStatus />
                </Link>
                <a href={site.links.directions} target="_blank" rel="noreferrer" className="hidden whitespace-nowrap hover:text-white lg:block">
                    {site.address.street}, {site.address.city}, Queens
                </a>
                <div className="flex shrink-0 items-center gap-5">
                    <a href={`tel:${site.phone.tel}`} className="font-semibold whitespace-nowrap text-white tabular-nums hover:underline">
                        {site.phone.display}
                    </a>
                    <a href={site.facebook} target="_blank" rel="noreferrer" className="hover:text-white" aria-label="Sariling Atin on Facebook">
                        <FacebookIcon className="h-4 w-4" />
                    </a>
                </div>
            </div>
        </div>
    );
}

const navLink = ({ isActive }: { isActive: boolean }) =>
    cn(
        'relative flex h-full items-center px-3 text-[0.95rem] font-semibold whitespace-nowrap transition-colors',
        'after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:transition-colors',
        isActive ? 'text-ink after:bg-red-600' : 'text-ink-2 after:bg-transparent hover:text-ink hover:after:bg-line'
    );

/**
 * the full-screen menu on phones and tablets. A native modal <dialog> keeps keyboard
 * focus inside it, closes on Escape, and hides the page behind it from screen readers
 */
function MobileMenu({ onClose }: { onClose: () => void }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (!dialog.open) dialog.showModal();
        closeRef.current?.focus();
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        // no dialog.close() here: unmounting removes the dialog anyway, and calling close()
        // would fire onClose (React's development double-mount would shut the menu instantly)
        return () => {
            document.body.style.overflow = previous;
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-label="Site menu"
            onClose={onClose}
            className="m-0 h-dvh max-h-none w-full max-w-none animate-fade overflow-y-auto bg-paper p-0 text-ink backdrop:bg-transparent xl:hidden"
        >
            <div className="flex min-h-full flex-col">
                <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between border-b border-line">
                    <Link to="/" onClick={onClose} aria-label="Sariling Atin home">
                        <Logo className="h-9 sm:h-10 xl:h-12" />
                    </Link>
                    <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu" className="-mr-2 grid h-11 w-11 place-items-center text-ink">
                        <X className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                </div>

                <nav aria-label="Main" className="shell flex-1 py-4">
                    <ul>
                        {[{ to: '/', label: 'Home' }, ...nav].map((item) => (
                            <li key={item.to} className="border-b border-line-2">
                                <NavLink
                                    to={item.to}
                                    end={item.to === '/'}
                                    onClick={onClose}
                                    className={({ isActive }) => cn('block py-3.5 font-display text-[1.75rem] leading-tight', isActive ? 'text-red-600' : 'text-ink')}
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="shell grid gap-4 pt-2 pb-8">
                    <ButtonAnchor href={`tel:${site.phone.tel}`} size="lg">
                        Call {site.phone.display}
                    </ButtonAnchor>
                    <p className="text-center text-[0.95rem] text-ink-3">
                        {site.address.street}, {site.address.city}, NY {site.address.postalCode}
                        <br />
                        <StoreStatus />
                    </p>
                </div>
            </div>
        </dialog>
    );
}

export default function Header() {
    const { pathname } = useLocation();
    // the menu remembers which page it was opened on, so moving to another
    // page (a link, or the back button) closes it by itself
    const [openOn, setOpenOn] = useState<string | null>(null);
    const open = openOn === pathname;

    return (
        <>
            <TopBar />
            <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/90">
                <div className="shell flex h-[4.5rem] items-center gap-4">
                    <Link to="/" aria-label="Sariling Atin home" className="shrink-0">
                        <Logo className="h-9 sm:h-10 xl:h-12" />
                    </Link>

                    <nav aria-label="Main" className="ml-auto hidden h-full xl:block">
                        <ul className="flex h-full items-stretch">
                            {nav.map((item) => (
                                <li key={item.to}>
                                    <NavLink to={item.to} className={navLink}>
                                        {item.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="ml-auto flex items-center gap-2 xl:ml-5">
                        <ButtonLink to="/catering" size="sm" className="max-[22rem]:hidden">
                            Order trays
                        </ButtonLink>
                        <button
                            type="button"
                            onClick={() => setOpenOn(pathname)}
                            aria-label="Open menu"
                            aria-expanded={open}
                            className="-mr-2 grid h-11 w-11 place-items-center text-ink xl:hidden"
                        >
                            <Menu className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </header>
            {open && <MobileMenu onClose={() => setOpenOn(null)} />}
        </>
    );
}
