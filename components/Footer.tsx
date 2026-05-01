import { Camera, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-bg-primary px-5 py-16 text-center lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-display text-5xl font-semibold tracking-[0.18em] text-gold">
          De Amalux
        </h2>
        <p className="mt-3 font-display text-2xl italic text-gold-light">
          By reservation only.
        </p>

        <div className="mt-10 grid gap-4 text-sm text-gold-light/72 md:grid-cols-3">
          <span className="flex items-center justify-center gap-2">
            <MapPin className="h-4 w-4 text-gold" />
            14 Royal Avenue, Kyiv
          </span>
          <span className="flex items-center justify-center gap-2">
            <Phone className="h-4 w-4 text-gold" />
            +380 44 000 00 00
          </span>
          <span className="flex items-center justify-center gap-2">
            <Mail className="h-4 w-4 text-gold" />
            reservations@deamalux.com
          </span>
        </div>

        <div className="mt-9 flex justify-center gap-5 text-gold">
          <a href="#" aria-label="Instagram" className="transition hover:opacity-60">
            <Camera className="h-5 w-5" />
          </a>
          <a href="#" aria-label="Facebook" className="transition hover:opacity-60">
            <MessageCircle className="h-5 w-5" />
          </a>
        </div>

        <div className="my-9 h-px bg-gold/25" />
        <p className="text-xs text-gold-light/55">
          © 2025 De Amalux. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
