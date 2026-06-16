import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cars, getCar } from "@/data/cars";
import { CarImage } from "@/components/ui/CarImage";
import { CartoucheSpecs } from "@/components/ui/CartoucheSpecs";
import { PastilleHistoire } from "@/components/ui/PastilleHistoire";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { Filet } from "@/components/ui/Filet";
import { CarCard } from "@/components/sections/CarCard";
import { FicheGallery } from "@/components/sections/FicheGallery";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Car360Video } from "@/components/viewer/Car360Video";
import { Car360Soon } from "@/components/viewer/Car360Soon";
import { STATUS_META, accentColor } from "@/lib/taxonomy";
import { dict } from "@/lib/i18n";
import { Flag } from "@/components/ui/Flag";
import { SITE_URL } from "@/lib/site";
import { GarageControl } from "@/components/garage/GarageControl";

export function generateStaticParams() {
  return cars.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = getCar(slug);
  if (!car) return { title: "Voiture introuvable" };
  return {
    title: car.name,
    description: car.tagline,
    alternates: { canonical: `/collection/${slug}` },
    openGraph: {
      title: `${car.name} · Le Conservatoire`,
      description: car.tagline,
      type: "article",
    },
  };
}

export default async function CarPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = getCar(slug);
  if (!car) notFound();

  const paragraphs = car.story.split("\n\n");
  const galleryImages = [car.image, ...(car.gallery || [])].filter(Boolean);
  const related = (car.relatedSlugs || [])
    .map((s) => getCar(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const accent = accentColor(car.accent);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: car.name,
    manufacturer: { "@type": "Organization", name: car.maker },
    brand: { "@type": "Brand", name: car.maker },
    modelDate: String(car.yearStart),
    productionDate: String(car.yearStart),
    description: car.tagline,
    countryOfOrigin: car.country,
    url: `${SITE_URL}/collection/${car.slug}`,
    ...(car.image ? { image: `${SITE_URL}${car.image}` } : {}),
    ...(car.engine
      ? { vehicleEngine: { "@type": "EngineSpecification", name: car.engine } }
      : {}),
    ...(car.valueUSDM
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "USD",
            highPrice: Math.round(car.valueUSDM * 1_000_000),
          },
        }
      : {}),
  };

  return (
    <article className="bg-ink text-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <header className="relative h-[80vh] min-h-[560px] w-full overflow-hidden">
        <div className="absolute inset-0 scale-105">
          <CarImage car={car} priority sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
        <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-16 md:px-10">
          <Link
            href="/collection"
            className="label link-underline mb-6 inline-flex w-fit items-center gap-2 text-cream-soft hover:text-ocre"
          >
            <span aria-hidden>←</span> {dict.collection.title}
          </Link>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <PastilleHistoire type={car.storyType} />
            <span className="rounded-full border border-cream/20 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-cream-soft">
              <Flag code={car.flag} /> {car.country}
            </span>
            <span
              className="rounded-full px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-ink"
              style={{ background: STATUS_META[car.status].tone }}
            >
              {STATUS_META[car.status].label}
            </span>
          </div>
          <h1 className="max-w-4xl font-display text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.98] tracking-tight text-balance">
            {car.name}
          </h1>
          <p className="mt-4 font-condensed text-sm uppercase tracking-[0.25em] text-brass-bright">
            {car.maker} · {car.years} · {car.builtLabel}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1100px] px-6 py-20 md:px-10">
        {/* Cartouche d'identité */}
        <section className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[var(--line)] bg-[var(--line)] sm:grid-cols-4">
          {[
            { l: dict.car.maker, v: car.maker },
            { l: dict.car.designer, v: car.carrossier || car.designer || "—" },
            { l: dict.car.built, v: car.rarityLabel },
            { l: dict.car.status, v: STATUS_META[car.status].label },
          ].map((x) => (
            <div key={x.l} className="flex flex-col gap-1 bg-ink px-5 py-5">
              <span className="font-condensed text-[0.6rem] uppercase tracking-[0.22em] text-[var(--fg-faint)]">
                {x.l}
              </span>
              <span className="font-display text-lg">{x.v}</span>
            </div>
          ))}
        </section>

        {/* MON GARAGE */}
        <div className="mt-8 border-t border-[var(--line)] pt-6">
          <GarageControl slug={car.slug} name={car.shortName} />
        </div>

        {/* LE RÉCIT */}
        <section className="py-20 md:py-28">
          <Reveal className="mb-3 flex items-center gap-4" y={16}>
            <span className="numeral text-3xl text-brass/50">01</span>
            <h2 className="label text-ocre">{dict.car.story}</h2>
          </Reveal>
          <Reveal y={24}>
            <p className="mb-10 max-w-3xl font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-tight tracking-tight text-balance">
              {car.tagline}
            </p>
          </Reveal>

          <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
            <div className="max-w-2xl">
              {paragraphs.map((p, i) => (
                <Reveal key={i} y={20} delay={i * 0.04}>
                  <p
                    className={`mb-6 font-serif text-lg leading-[1.85] text-cream-soft/90 ${
                      i === 0
                        ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-ocre"
                        : ""
                    }`}
                  >
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <aside className="md:pt-2">
              <Reveal y={24}>
                <blockquote
                  className="border-l-2 pl-6 font-accent text-2xl italic leading-snug text-cream md:text-3xl"
                  style={{ borderColor: accent }}
                >
                  « {car.pullQuote} »
                </blockquote>
              </Reveal>
            </aside>
          </div>
        </section>

        {galleryImages.length > 0 && (
          <>
            <Filet />
            <section className="py-20 md:py-24">
              <div className="mb-10 flex items-center gap-4">
                <span className="numeral text-3xl text-brass/50">02</span>
                <h2 className="label text-ocre">{dict.car.gallery}</h2>
              </div>
              <FicheGallery images={galleryImages} name={car.shortName} />
            </section>
          </>
        )}

        <Filet />

        {/* SPÉCIFICATIONS */}
        <section className="py-20 md:py-24">
          <div className="mb-10 flex items-center gap-4">
            <span className="numeral text-3xl text-brass/50">03</span>
            <h2 className="label text-ocre">{dict.car.specs}</h2>
          </div>
          <CartoucheSpecs
            specs={[
              { label: "Moteur", value: car.engine },
              { label: "Puissance", value: car.power },
              { label: "Vitesse de pointe", value: car.topSpeed },
              { label: "0–100 km/h", value: car.acceleration },
              { label: "Poids", value: car.weight },
              { label: "Transmission", value: car.transmission },
              { label: "Transmission aux roues", value: car.drivetrain },
              { label: "Années de production", value: car.years },
            ]}
          />
        </section>

        <Filet />

        {/* RARETÉ & VALEUR */}
        <section className="grid gap-10 py-20 md:grid-cols-2 md:py-24">
          <div>
            <div className="mb-8 flex items-center gap-4">
              <span className="numeral text-3xl text-brass/50">04</span>
              <h2 className="label text-ocre">{dict.car.rarity}</h2>
            </div>
            {car.valueUSDM ? (
              <p className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none text-ocre">
                <Counter to={car.valueUSDM} suffix=" M$" decimals={car.valueUSDM % 1 ? 1 : 0} />
              </p>
            ) : (
              <p className="font-display text-[clamp(2rem,4vw,3rem)] leading-none text-ocre">
                Inestimable
              </p>
            )}
            <p className="mt-4 font-serif text-lg text-cream-soft/80">{car.value}</p>
          </div>
          <div className="flex flex-col justify-center gap-4 border-l border-[var(--line)] pl-8">
            <div>
              <span className="label text-[var(--fg-faint)]">Rareté</span>
              <p className="mt-1 font-display text-2xl">{car.rarityLabel}</p>
            </div>
            <div>
              <span className="label text-[var(--fg-faint)]">Production</span>
              <p className="mt-1 font-serif text-cream-soft/80">{car.builtLabel}</p>
            </div>
          </div>
        </section>

        {/* FAITS MARQUANTS */}
        {car.facts?.length > 0 && (
          <>
            <Filet />
            <section className="py-20 md:py-24">
              <div className="mb-12 flex items-center gap-4">
                <span className="numeral text-3xl text-brass/50">05</span>
                <h2 className="label text-ocre">{dict.car.facts}</h2>
              </div>
              <ol className="relative ml-2 border-l border-[var(--line-strong)]">
                {car.facts.map((f, i) => (
                  <Reveal key={i} y={16} delay={i * 0.05}>
                    <li className="relative mb-8 pl-8">
                      <span
                        className="absolute -left-[5px] top-2 h-2 w-2 rounded-full"
                        style={{ background: accent }}
                      />
                      <span className="font-mono text-sm text-ocre">{f.year}</span>
                      <p className="mt-1 font-serif text-lg text-cream-soft/90">{f.label}</p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </section>
          </>
        )}

        {/* Visionneuse 360° */}
        <Filet />
        <section className="py-16">
          <div className="mb-8 flex items-center gap-4">
            <span className="numeral text-3xl text-brass/50">06</span>
            <h2 className="label text-ocre">{dict.car.viewer}</h2>
          </div>
          {car.video360 ? (
            <Car360Video src={car.video360} poster={car.image} name={car.shortName} />
          ) : (
            <Car360Soon car={car} />
          )}
        </section>
      </div>

      {/* À DÉCOUVRIR AUSSI */}
      {related.length > 0 && (
        <section className="border-t border-[var(--line)] bg-ink-800">
          <div className="mx-auto max-w-[1500px] px-6 py-20 md:px-10 md:py-28">
            <div className="mb-10 flex items-end justify-between gap-6">
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] tracking-tight">
                {dict.car.related}
              </h2>
              <MagneticButton href="/collection" variant="outline" dataCursor={dict.nav.explore}>
                {dict.gallery.cta} →
              </MagneticButton>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((c) => (
                <CarCard key={c.slug} car={c} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
