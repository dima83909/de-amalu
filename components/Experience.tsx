"use client";

import { motion } from "framer-motion";
import { Gem, Utensils, Wine } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const experiences = [
  {
    icon: Wine,
    title: "Curated Champagne Cellar",
    copy: "Prestige cuvees, grand cru Burgundy, and rare bottles served with quiet confidence."
  },
  {
    icon: Gem,
    title: "Private Dining Suites",
    copy: "Candlelit rooms for confidential dinners, celebrations, and elegant late-night occasions."
  },
  {
    icon: Utensils,
    title: "Chef's Tasting Menu",
    copy: "A seasonal procession of precision, theatre, and deeply luxurious flavor."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="noise-section px-5 py-24 md:py-36 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <h2 className="text-center font-display text-5xl font-semibold text-gold md:text-7xl">
            The De Amalux Experience
          </h2>
        </AnimatedSection>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {experiences.map((item, index) => {
            const Icon = item.icon;
            return (
              <AnimatedSection key={item.title} delay={index * 0.12}>
                <motion.article
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="group relative min-h-80 overflow-hidden bg-surface p-8 shadow-[0_24px_80px_rgba(0,0,0,0.12)]"
                >
                  <div className="absolute left-0 top-0 h-0.5 w-14 bg-gold transition-all duration-700 group-hover:w-full" />
                  <Icon className="h-11 w-11 text-gold" />
                  <h3 className="mt-10 font-display text-4xl leading-tight text-diamond">
                    {item.title}
                  </h3>
                  <p className="mt-5 leading-8 text-gold-light/72">{item.copy}</p>
                </motion.article>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
