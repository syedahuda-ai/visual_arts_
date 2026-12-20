import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { img, divisions, collections, products, journal, projects, collaborations } from "@/lib/data";
import { HomeHero } from "@/components/site/home-hero";
import { WorkRail } from "@/components/site/work-rail";
import { CollectionCard, ProductCard } from "@/components/site/cards";
import { Eyebrow, SectionHead, Marquee, Stat } from "@/components/site/editorial";
import { Reveal, ParallaxImage } from "@/components/site/motion";

export default function HomePage() {
  const featured = products.filter((p) => p.featured).slice(0, 6);
  const currentCollections = collections.filter((c) => c.status !== "Upcoming").slice(0, 4);
  const latestJournal = journal.slice(0, 3);
  const selectedProjects = projects.slice(0, 3);

  return (
    <div className="overflow-hidden">
      <HomeHero
        image={img("photo-1539109136881-3be0616acf4b", 2200, 70)}
        secondary={img("photo-1515886657613-9f3515b0c78f", 900)}
      />

      <Marquee
        items={[
          "FORM / WEAR",
          "Sculptural garments",
          "FORM / OBJECT",
          "Collectible editions",
          "FORM / LIVING",
          "Functional design",
          "Bengaluru — Paris",
        ]}
      />

      {/* MANIFESTO */}
      <section className="relative border-b border-[rgba(232,231,225,0.12)] py-20 md:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <Eyebrow className="mb-6">The premise</Eyebrow>
            <p className="mono text-titanium">01 — Philosophy</p>
            <div className="mt-8 flex flex-col gap-6">
              <Stat value="03" label="Creative divisions" />
              <Stat value="24" label="Countries shipped" />
              <Stat value="2024" label="Studio founded" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display text-[clamp(1.9rem,4.6vw,4.4rem)] leading-[0.98]">
              We make objects that refuse to stay{" "}
              <span className="text-lime">in one category</span>.
            </h2>
            <div className="mt-8 grid gap-6 text-[0.95rem] leading-relaxed text-paper/65 sm:grid-cols-2">
              <p>
                FORM / FUTURE is an independent art and design house working between
                sculpture, fashion and the objects that furnish a life. We treat every
                piece as an edition — documented, numbered and made with intention.
              </p>
              <p>
                The studio is organised into three divisions that share one grammar:
                FORM / WEAR for the body, FORM / OBJECT for the hand, FORM / LIVING for
                the room. One brand, three ways of encountering art.
              </p>
            </div>
            <Link href="/about" className="link-underline mono mt-10 inline-flex text-lime">
              Read the brand philosophy <ArrowUpRight className="size-4" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* DIVISIONS */}
      <section className="py-20 md:py-28">
        <div className="shell">
          <SectionHead
            index="01"
            eyebrow="Creative divisions"
            title={
              <>
                Three divisions.
                <br />
                <span className="text-paper/55">One language.</span>
              </>
            }
            body="Each division has its own material logic and mode of presentation, held together by a shared commitment to concept, craft and edition."
            action={{ label: "All collections", href: "/collections" }}
          />
          <div className="grid gap-px border border-[rgba(232,231,225,0.12)] bg-[rgba(232,231,225,0.12)] md:grid-cols-3">
            {divisions.map((d, i) => (
              <Reveal key={d.id} delay={i * 0.08} className="bg-ink">
                <Link
                  href={`/${d.slug}`}
                  className="group flex h-full flex-col"
                  data-cursor={`Enter ${d.label}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden md:aspect-[3/4]">
                    <Image
                      src={d.image}
                      alt={`${d.name} division`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-80" />
                    <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
                      <span className="mono text-lime">{d.index}</span>
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: d.accent }}
                        aria-hidden
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                      <h3 className="display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-none">
                        {d.name}
                      </h3>
                      <p className="mt-2 text-sm text-paper/60">{d.tagline}</p>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                    <p className="text-sm leading-relaxed text-paper/60">{d.intro}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-[rgba(232,231,225,0.12)] pt-4">
                      <span className="mono-sm text-titanium">{d.disciplines[0]}</span>
                      <span className="flex size-9 items-center justify-center border border-paper/25 transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                        <ArrowUpRight className="size-4" strokeWidth={1.5} />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="border-y border-[rgba(232,231,225,0.12)] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            index="02"
            eyebrow="Featured collections"
            title={
              <>
                Editions,
                <br />
                in sequence.
              </>
            }
            body="Each collection is a closed study — a set of pieces produced together, released once, and archived when the edition is complete."
            action={{ label: "View archive", href: "/collections" }}
          />
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {currentCollections.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 2) * 0.08}>
                <CollectionCard collection={c} large={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORKS RAIL */}
      <section className="py-20 md:py-28">
        <div className="shell">
          <SectionHead
            index="03"
            eyebrow="Selected works"
            title="Pieces currently in the studio."
            body="A rotating selection of available editions, commissions and one-off works. Availability is indicated on each piece; commissions are handled directly with the studio."
            action={{ label: "All pieces", href: "/collections" }}
          />
          <WorkRail items={featured} />
        </div>
      </section>

      {/* EDITORIAL */}
      <section className="relative overflow-hidden border-y border-[rgba(232,231,225,0.12)]">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative min-h-[64vh] overflow-hidden lg:min-h-[92vh]">
            <ParallaxImage className="absolute inset-0">
              <Image
                src={img("photo-1509631179647-0177331693ae", 1800)}
                alt="Experimental fashion editorial — sculptural silhouette"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </ParallaxImage>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20" />
            <div className="absolute left-5 top-5 md:left-8 md:top-8">
              <span className="tag bg-ink/60 text-paper backdrop-blur-sm">Editorial / Second Skin</span>
            </div>
            <div className="absolute inset-x-5 bottom-6 md:inset-x-8 md:bottom-10">
              <p className="mono mb-3 text-lime">Filed under — Wearable Art</p>
              <p className="max-w-xl font-display text-[clamp(1.3rem,2.6vw,2rem)] leading-tight text-paper">
                “A garment has to move. That single constraint changes everything about how
                we borrow from sculpture.”
              </p>
              <p className="mono-sm mt-4 text-muted">Studio note, November 2026</p>
            </div>
          </div>
          <div className="flex flex-col justify-between bg-[#0c0d10] p-8 md:p-12 lg:p-16">
            <div>
              <Eyebrow className="mb-8">Editorial</Eyebrow>
              <h2 className="display text-[clamp(1.9rem,3.4vw,3.2rem)]">
                The body as
                <br />
                exhibition space.
              </h2>
              <p className="mt-6 text-[0.95rem] leading-relaxed text-paper/65">
                Our editorial practice documents each collection as it is made —
                in the studio, on the body and in the spaces the work is shown. The result
                is a running visual record of how ideas move from sketch to edition.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[rgba(232,231,225,0.12)] pt-6">
                <div>
                  <p className="mono-sm text-titanium">Photography</p>
                  <p className="mt-1 text-sm text-paper/80">In-studio &amp; location</p>
                </div>
                <div>
                  <p className="mono-sm text-titanium">Archive</p>
                  <p className="mt-1 text-sm text-paper/80">2024 — 2027</p>
                </div>
              </div>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={img("photo-1529139574466-a303027c1d8b", 800)}
                  alt="Editorial detail of a sculptural garment"
                  fill
                  sizes="20vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={img("photo-1515886657613-9f3515b0c78f", 800)}
                  alt="Editorial detail of a wearable art piece"
                  fill
                  sizes="20vw"
                  className="object-cover"
                />
              </div>
            </div>
            <Link href="/wear" className="link-underline mono mt-8 inline-flex text-lime">
              Explore FORM / WEAR <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY / PROCESS */}
      <section className="py-20 md:py-32">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <Reveal>
              <Eyebrow className="mb-6">Studio philosophy</Eyebrow>
              <h2 className="display text-[clamp(2rem,4.4vw,4rem)]">
                Concept first.
                <br />
                <span className="text-paper/55">Material always.</span>
              </h2>
              <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-paper/65">
                Every piece begins as a question — about the body, the object or the room.
                We answer it in materials: silk and brass, resin and stone, ash and steel.
                Nothing is designed to be disposable.
              </p>
              <div className="mt-10 space-y-0">
                {[
                  { k: "Research", v: "Concept, references and material studies in the studio." },
                  { k: "Prototype", v: "Hand-built samples tested on the body, hand and in space." },
                  { k: "Edition", v: "Produced in small numbered runs with partner workshops." },
                  { k: "Document", v: "Archived, photographed and catalogued for the record." },
                ].map((step, i) => (
                  <div
                    key={step.k}
                    className="grid grid-cols-[auto_1fr] gap-5 border-t border-[rgba(232,231,225,0.14)] py-5 last:border-b"
                  >
                    <span className="mono-sm text-lime">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="font-display text-lg tracking-tight">{step.k}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{step.v}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.12} className="grid grid-cols-2 gap-4 lg:gap-6">
              <div className="relative col-span-2 aspect-[16/10] overflow-hidden">
                <Image
                  src={img("photo-1577083552431-6e5fd01aa342", 1400)}
                  alt="Sculptural object study in the studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={img("photo-1549490349-8643362247b5", 800)}
                  alt="Material study — cast form"
                  fill
                  sizes="22vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={img("photo-1513364776144-60967b0f800f", 800)}
                  alt="Studio process and material research"
                  fill
                  sizes="22vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="border-y border-[rgba(232,231,225,0.12)] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            index="04"
            eyebrow="Projects & exhibitions"
            title="Where the work has been shown."
            body="Selected exhibitions, installations and performances from the studio archive — presented as documents rather than marketing."
            action={{ label: "All projects", href: "/projects" }}
          />
          <div className="space-y-0">
            {selectedProjects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="group grid grid-cols-[auto_1fr] items-center gap-5 border-t border-[rgba(232,231,225,0.14)] py-6 last:border-b md:grid-cols-[auto_1.4fr_0.8fr_auto] md:gap-8"
                >
                  <span className="mono-sm text-titanium">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex items-center gap-5">
                    <div className="relative size-16 shrink-0 overflow-hidden md:size-20">
                      <Image src={p.image} alt="" fill sizes="80px" className="object-cover" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg tracking-tight transition-colors group-hover:text-lime md:text-2xl">
                        {p.title}
                      </h3>
                      <p className="mono-sm mt-1 text-titanium">{p.type}</p>
                    </div>
                  </div>
                  <p className="col-start-2 hidden text-sm text-muted md:col-start-auto md:block">
                    {p.location}
                  </p>
                  <div className="col-start-2 flex items-center gap-3 md:col-start-auto">
                    <span className="mono-sm text-titanium">{p.year}</span>
                    <span className="flex size-9 items-center justify-center border border-paper/25 transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                      <ArrowUpRight className="size-4" strokeWidth={1.5} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS GRID */}
      <section className="py-20 md:py-28">
        <div className="shell">
          <SectionHead
            index="05"
            eyebrow="Selected pieces"
            title="Collectible, wearable, livable."
            body="Original artworks, numbered editions and functional design — clearly distinguished, always documented."
          />
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featured.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <ProductCard product={p} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="border-t border-[rgba(232,231,225,0.12)] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            index="06"
            eyebrow="Journal"
            title="Notes, essays and process."
            body="The studio journal records thinking as it happens — material research, exhibition notes and longer essays on the practice."
            action={{ label: "All entries", href: "/journal" }}
          />
          <div className="grid gap-10 md:grid-cols-3">
            {latestJournal.map((entry, i) => (
              <Reveal key={entry.slug} delay={i * 0.07}>
                <Link href={`/journal/${entry.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={entry.image}
                      alt={entry.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="mono-sm text-lime">{entry.category}</span>
                    <span className="mono-sm text-titanium">{entry.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl leading-snug tracking-tight transition-colors group-hover:text-lime">
                    {entry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{entry.excerpt}</p>
                  <p className="mono-sm mt-4 text-titanium">{entry.date}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COLLABORATIONS */}
      <section className="border-t border-[rgba(232,231,225,0.12)] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            index="07"
            eyebrow="Collaborations"
            title="Made with others."
            body="The studio works with architects, glassmakers, textile ateliers and institutions on commissions and editions."
            action={{ label: "All collaborations", href: "/collaborations" }}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {collaborations.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.06}>
                <Link href="/collaborations" className="group block" data-cursor="View partner">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={c.image}
                      alt={`${c.partner} collaboration`}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="mono-sm text-lime">{c.discipline}</p>
                      <p className="mt-1 font-display text-lg tracking-tight">{c.partner}</p>
                    </div>
                  </div>
                  <p className="mono-sm mt-3 text-titanium">{c.title}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-[rgba(232,231,225,0.12)]">
        <div className="absolute inset-0">
          <Image
            src={img("photo-1618005182384-a83a8bd57fbe", 2000)}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-25"
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
        </div>
        <div className="shell relative py-24 text-center md:py-36">
          <Eyebrow className="mb-8 justify-center">Commissions open</Eyebrow>
          <h2 className="display mx-auto max-w-[22ch] text-[clamp(2.2rem,6vw,5.5rem)]">
            Commission a piece made for you.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[0.95rem] leading-relaxed text-paper/65">
            The studio accepts a limited number of commissions each year across wearable
            art, sculpture and interiors. Enquiries are reviewed personally.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link href="/contact" className="btn btn-solid group">
              Start an enquiry
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.6} />
            </Link>
            <Link href="/projects" className="btn">
              See past projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
