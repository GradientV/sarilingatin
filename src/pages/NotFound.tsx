import Seo from '@/components/Seo';
import { ArrowLink } from '@/components/ui/Arrow';
import { ButtonLink } from '@/components/ui/Button';
import { nav } from '@/data/site';

export default function NotFound() {
    return (
        <>
            <Seo title="Page not found | Sariling Atin" description="This page doesn’t exist. Find the menu, catering, grocery, padala and visit pages here." />
            <section className="shell py-20 sm:py-28">
                <div className="max-w-2xl">
                    <h1 className="display text-[2.6rem] sm:text-[3.6rem]">We couldn’t find that page</h1>
                    <p className="mt-5 text-lg leading-relaxed text-ink-2 sm:text-xl">The link may be old or mistyped. Everything else is still here.</p>
                    <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                        <ButtonLink to="/" size="lg">
                            Back to the home page
                        </ButtonLink>
                        <ArrowLink to="/menu">See the menu</ArrowLink>
                    </div>
                </div>
                <ul className="mt-16 grid max-w-3xl gap-x-10 border-t border-line sm:grid-cols-2">
                    {nav.map((item) => (
                        <li key={item.to} className="border-b border-line-2 py-3.5">
                            <ArrowLink to={item.to}>{item.label}</ArrowLink>
                        </li>
                    ))}
                </ul>
            </section>
        </>
    );
}
