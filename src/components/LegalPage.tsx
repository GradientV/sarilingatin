// the shared frame for the privacy policy, terms and accessibility statement
import type { ReactNode } from 'react';
import { site } from '@/data/site';

type Props = {
    title: string;
    intro: string;
    updated: string;
    children: ReactNode;
};

export default function LegalPage({ title, intro, updated, children }: Props) {
    return (
        <>
            <section className="border-b border-line bg-paper-2">
                <div className="shell pt-14 pb-12 sm:pt-20">
                    <h1 className="display text-[2.6rem] sm:text-[3.4rem]">{title}</h1>
                    <p className="mt-4 max-w-2xl text-lg text-ink-2">{intro}</p>
                    <p className="mt-6 label">Last updated {updated}</p>
                </div>
            </section>
            <div className="shell">
                <article className="prose-legal py-14">
                    {children}
                    <h2>Contact us</h2>
                    <p>
                        {site.legalName}
                        <br />
                        {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
                        <br />
                        Phone: <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
                        <br />
                        Fax: {site.fax.display}
                        <br />
                        Facebook:{' '}
                        <a href={site.facebook} target="_blank" rel="noreferrer">
                            {site.facebookHandle}
                        </a>
                    </p>
                </article>
            </div>
        </>
    );
}
