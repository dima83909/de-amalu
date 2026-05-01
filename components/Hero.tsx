"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center px-5 text-center">
      <Image
        src="/de-amalux-hero.png"
        alt="Candlelit luxury dining room at De Amalux"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.16),transparent_34%),linear-gradient(rgba(0,0,0,0.66),rgba(0,0,0,0.76)),linear-gradient(90deg,rgba(10,8,6,0.92),transparent_48%,rgba(10,8,6,0.84))]" />

      <motion.div
        className="relative z-10 max-w-5xl pt-20"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.18 }}
      >
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mx-auto mb-8 w-fit text-xs uppercase tracking-[0.42em] text-gold-light"
        >
          Fine dining by invitation
        </motion.p>
        <motion.h1
          variants={fadeUp}
          transition={{ duration: 1, ease: "easeOut" }}
          className="font-display text-[clamp(4rem,13vw,11rem)] font-semibold leading-[0.82] tracking-[0.18em] text-gold"
        >
          De Amalux
        </motion.h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ duration: 1.1, delay: 0.5, ease: "easeOut" }}
          className="mx-auto my-8 h-px bg-gold"
        />
        <motion.p
          variants={fadeUp}
          transition={{ duration: 1, ease: "easeOut" }}
          className="font-display text-2xl italic text-gold-light md:text-4xl"
        >
          Where every evening becomes a legend.
        </motion.p>
        <motion.div
          variants={fadeUp}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mt-11"
        >
          <a
            href="#reservations"
            className="inline-flex items-center justify-center border border-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.28em] text-gold transition duration-700 hover:bg-gold hover:text-bg-primary"
          >
            Request a Reservation
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
