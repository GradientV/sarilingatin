import PageHero from '@/components/PageHero';
import PressList from '@/components/PressList';
import Seo from '@/components/Seo';
import SisterStores from '@/components/SisterStores';
import Photo from '@/components/ui/Photo';
import SectionHeading from '@/components/ui/SectionHeading';
import { ANNIVERSARY_QUOTE, OWNER_THANKS, TIMELINE } from '@/data/story';
import { storeSchema } from '@/lib/schema';

export default function Story() {
    return (
        <>
            <Seo pageId="story" schema={storeSchema()} />
            <PageHero
                photo="tenthAnniversary"
                title="A family store on Queens Boulevard since 2014"
                intro={
                    <p>
                        Sariling atin is Tagalog for “our very own.” It’s the name of a family business, and the feeling of walking into a place that smells like your lola’s
                        kitchen, on the other side of the world from home.
                    </p>
                }
            />

            <section aria-labelledby="family-title" className="shell py-20 lg:py-28">
                <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-6">
                        <SectionHeading id="family-title" title="The Concepcion family" />
                        <div className="mt-6 space-y-5 text-[1.08rem] leading-relaxed text-ink-2 sm:text-lg">
                            <p>
                                Sariling Atin is run by the Concepcion family: Celso “Nilo” and Rosario “Rose” Concepcion, their daughters, and a few more relatives behind the
                                counter. They started with a small fast-food counter and grocery in Toms River, New Jersey, and named it for their girls: RJ, for Rocel and Julia.
                            </p>
                            <p>
                                In 2014 they brought it to Queens Boulevard. A relative tipped them off to an empty furniture showroom by Queens Center mall; after months of permits
                                and paperwork, the doors opened on April 5, 2014, and the line went out the door. Home-style cooking, served turo-turo style, with a grocery full of
                                things you couldn’t find anywhere else on the boulevard.
                            </p>
                            <p>
                                Ten years later the family is still here, still cooking, and still sending boxes and padala home for the community, the same way so many of our
                                families got started.
                            </p>
                        </div>
                        <blockquote className="mt-12 border-l-2 border-red-600 pl-6">
                            <p className="display text-[1.6rem] leading-snug -indent-[0.42em] sm:text-[1.85rem]">“{ANNIVERSARY_QUOTE.text}”</p>
                            <footer className="mt-3 text-[0.92rem] text-ink-3">{ANNIVERSARY_QUOTE.source}</footer>
                        </blockquote>
                    </div>
                    <figure className="lg:col-span-5 lg:col-start-8">
                        <Photo photo="elmhurstCounter" sizes="(min-width: 1024px) 38vw, 92vw" className="aspect-[4/5] w-full" />
                        <figcaption className="mt-3 text-[0.9rem] leading-relaxed text-ink-3">
                            Inside the Elmhurst store: red walls, the counter, and a chalkboard that reads “Sariling Atin, ‘our own.’”
                        </figcaption>
                    </figure>
                </div>
            </section>

            <section aria-labelledby="timeline-title" className="bg-paper-2">
                <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
                    <div className="lg:col-span-4">
                        <h2 id="timeline-title" className="display text-[2.3rem] sm:text-[2.85rem] lg:sticky lg:top-28">
                            From Toms River to Queens Boulevard
                        </h2>
                    </div>
                    <ol className="border-t border-line lg:col-span-8">
                        {TIMELINE.map((milestone) => (
                            <li key={milestone.year} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[8.5rem_1fr] sm:gap-8">
                                <p className="display text-[1.35rem] text-red-600 tabular-nums">{milestone.year}</p>
                                <div>
                                    <h3 className="text-[1.5rem]">{milestone.title}</h3>
                                    <p className="mt-2 leading-relaxed text-ink-2">{milestone.body}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section aria-labelledby="stores-title" className="shell py-20 lg:py-28">
                <SectionHeading
                    id="stores-title"
                    title="The family’s other stores"
                    intro={<p>Elmhurst is the family’s store in New York. They also run Sariling Atin stores in New Jersey.</p>}
                />
                <SisterStores className="mt-12" />
            </section>

            <section aria-labelledby="press-title" className="border-t border-line">
                <div className="shell grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
                    <h2 id="press-title" className="display text-[2.3rem] sm:text-[2.85rem] lg:col-span-4">
                        In the press
                    </h2>
                    <div className="lg:col-span-8">
                        <PressList />
                        <figure className="mt-16">
                            <blockquote className="display text-[1.6rem] sm:text-[1.85rem]">“{OWNER_THANKS.text}”</blockquote>
                            <figcaption className="mt-2 text-[0.95rem] text-ink-3">
                                {OWNER_THANKS.name}, {OWNER_THANKS.role}
                            </figcaption>
                        </figure>
                    </div>
                </div>
            </section>
        </>
    );
}
