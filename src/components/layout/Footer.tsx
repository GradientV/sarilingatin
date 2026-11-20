// the footer: the store's counter faded into charcoal behind the wordmark, then how to
// reach the store, the hours, the pages, and the legal line with the GradientV credit.
import { Link } from 'react-router';
import Logo from '@/components/brand/Logo';
import FacebookIcon from '@/components/ui/FacebookIcon';
import { Backdrop } from '@/components/ui/Photo';
import { nav, remittanceHours, site } from '@/data/site';
import { formatRange, hoursSummary } from '@/lib/hours';

const YEAR = new Date().getFullYear();

const heading = 'font-sans text-[0.74rem] font-bold tracking-[0.14em] text-paper uppercase';
const link = 'text-white/78 hover:text-white hover:underline underline-offset-4';

export default function Footer() {
    return (
        <footer className="on-dark relative isolate overflow-hidden bg-night text-[0.97rem] text-white/72">
            <Backdrop photo="elmhurstCounter" className="object-[50%_40%] opacity-[0.2]" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-night via-night/85 to-night/65" />

            <div className="shell pt-16 lg:pt-20">
                <div className="flex flex-col gap-8 border-b border-white/15 pb-12 lg:flex-row lg:items-end lg:justify-between">
                    <Link to="/" aria-label="Sariling Atin home" className="self-start">
                        <Logo tone="paper" />
                    </Link>
                    <p className="display max-w-lg text-[1.75rem] leading-[1.15] text-paper sm:text-[2.05rem] lg:text-right">Family-run on Queens Boulevard since 2014.</p>
                </div>
            </div>

            <div className="shell grid gap-12 py-12 md:grid-cols-3 lg:py-14">
                <div>
                    <h2 className={heading}>Visit</h2>
                    <address className="mt-4 space-y-1 not-italic">
                        <a href={site.links.directions} target="_blank" rel="noreferrer" className={link}>
                            {site.address.street}
                            <br />
                            {site.address.city}, {site.address.region} {site.address.postalCode}
                        </a>
                        <p className="pt-3">
                            <a href={`tel:${site.phone.tel}`} className="text-[1.05rem] font-semibold text-white tabular-nums hover:underline">
                                {site.phone.display}
                            </a>
                        </p>
                        <p className="tabular-nums">Fax {site.fax.display}</p>
                    </address>
                    <a href={site.facebook} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2.5 text-white/78 hover:text-white" aria-label="Sariling Atin on Facebook">
                        <FacebookIcon className="h-[1.15rem] w-[1.15rem]" />
                        <span aria-hidden="true">{site.facebookHandle}</span>
                    </a>
                </div>

                <div>
                    <h2 className={heading}>Hours</h2>
                    <dl className="mt-4 space-y-3 tabular-nums">
                        <div>
                            <dt className="text-white/55">Kitchen and grocery</dt>
                            <dd className="text-white/85">{hoursSummary}</dd>
                        </div>
                        <div>
                            <dt className="text-white/55">Padala counter</dt>
                            <dd className="text-white/85">Daily {formatRange(remittanceHours)}</dd>
                        </div>
                    </dl>
                </div>

                <nav aria-label="Footer">
                    <h2 className={heading}>The store</h2>
                    <ul className="mt-4 space-y-2">
                        {nav.map((item) => (
                            <li key={item.to}>
                                <Link to={item.to} className={link}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className="border-t border-white/15">
                <div className="shell flex flex-col gap-3 py-5 text-[0.85rem] text-white/58 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
                    <p>
                        © <span suppressHydrationWarning>{YEAR}</span> {site.legalName}
                    </p>
                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                        <li>
                            <Link to="/privacy" className="hover:text-white hover:underline">
                                Privacy Policy
                            </Link>
                        </li>
                        <li>
                            <Link to="/terms" className="hover:text-white hover:underline">
                                Terms of Use
                            </Link>
                        </li>
                        <li>
                            <Link to="/accessibility" className="hover:text-white hover:underline">
                                Accessibility
                            </Link>
                        </li>
                        <li>
                            Designed &amp; built by{' '}
                            <a href="https://gradientv.com" target="_blank" rel="noopener" className="font-semibold text-white/85 hover:text-white hover:underline">
                                GradientV
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}
