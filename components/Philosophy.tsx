import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

export default function Philosophy() {
  return (
    <section id="philosophy" className="bg-bg-primary px-5 py-24 md:py-36 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1fr]">
        <AnimatedSection direction="left" className="relative aspect-[3/4] overflow-hidden border border-gold/25">
          <Image
            src="/de-amalux-hero.png"
            alt="Refined table setting at De Amalux"
            fill
            quality={90}
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-left"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(10,8,6,0.64)),linear-gradient(90deg,rgba(201,168,76,0.14),transparent)]" />
        </AnimatedSection>

        <AnimatedSection direction="right" delay={0.12}>
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">
            ◆ Our Philosophy
          </p>
          <h2 className="mt-6 font-display text-5xl font-semibold leading-tight text-diamond md:text-7xl">
            An Invitation to Perfection
          </h2>
          <div className="mt-8 space-y-6 text-base leading-8 text-gold-light/78 md:text-lg">
            <p>
              De Amalux is composed for guests who value discretion as much as
              brilliance. Every table is prepared with the calm precision of a
              private house, where service appears before it is requested.
            </p>
            <p>
              Our kitchen follows heritage French technique, rare seasonal
              ingredients, and a cellar selected for evenings that should not
              feel ordinary for even a minute.
            </p>
          </div>
          <div className="mt-10 h-px w-32 bg-gold" />
        </AnimatedSection>
      </div>
    </section>
  );
}
