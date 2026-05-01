import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const gallery = [
  {
    src: "/364484dd-c111-4b9c-a308-80ad82a439e0%202.PNG",
    alt: "Grand dining room at De Amalux",
    className: "h-80",
    position: "object-center"
  },
  {
    src: "/da3923c0-b1ed-42b9-a56b-ca1a05ae28b6.jpg",
    alt: "Crystal glassware and candlelight",
    className: "h-96",
    position: "object-center"
  },
  {
    src: "/da3923c0-b1ed-42b9-a56b-ca1a05ae28b6%202.jpg",
    alt: "Gold accented table setting",
    className: "h-72",
    position: "object-center"
  },
  {
    src: "/da3923c0-b1ed-42b9-a56b-ca1a05ae28b6%203.jpg",
    alt: "Champagne toned evening service",
    className: "h-96",
    position: "object-center"
  },
  {
    src: "/da3923c0-b1ed-42b9-a56b-ca1a05ae28b6%204.jpg",
    alt: "Private fine dining table",
    className: "h-80",
    position: "object-center"
  },
  {
    src: "/da3923c0-b1ed-42b9-a56b-ca1a05ae28b6%205.jpg",
    alt: "Old-money luxury restaurant ambience",
    className: "h-72",
    position: "object-center"
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-surface-soft px-5 py-24 md:py-36 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <p className="text-center text-xs uppercase tracking-[0.34em] text-gold-light/75">
            Gallery
          </p>
          <h2 className="mt-5 text-center font-display text-5xl font-semibold text-diamond md:text-7xl">
            Glimpses of the House
          </h2>
        </AnimatedSection>

        <AnimatedSection className="mt-14 columns-1 gap-4 sm:columns-2 md:columns-3">
          {gallery.map((image) => (
            <figure
              key={image.alt}
              className={`group relative mb-4 break-inside-avoid overflow-hidden border border-gold/15 ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                quality={90}
                sizes="(min-width: 768px) 33vw, 100vw"
                className={`object-cover transition duration-1000 group-hover:scale-105 ${image.position}`}
              />
              <div className="absolute inset-0 grid place-items-center bg-gold/0 transition duration-700 group-hover:bg-gold/30">
                <span className="translate-y-2 font-display text-5xl text-diamond opacity-0 transition duration-700 group-hover:translate-y-0 group-hover:opacity-100">
                  ◆
                </span>
              </div>
            </figure>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
