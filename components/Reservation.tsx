"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import AnimatedSection from "./AnimatedSection";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  preferredDate: z.string().min(1, "Please choose a preferred date."),
  guests: z.string().min(1, "Please select the number of guests."),
  occasion: z.string().optional()
});

type ReservationForm = z.infer<typeof schema>;

export default function Reservation() {
  const [submitted, setSubmitted] = useState(false);
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ReservationForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      phone: "",
      preferredDate: "",
      guests: "",
      occasion: ""
    }
  });

  const onSubmit = () => setSubmitted(true);

  return (
    <section id="reservations" className="diamond-pattern px-5 py-24 md:py-36 lg:px-8">
      <AnimatedSection className="mx-auto max-w-xl text-center">
        <p className="text-xs uppercase tracking-[0.34em] text-gold-light/75">
          Reservations
        </p>
        <h2 className="mt-5 font-display text-5xl font-semibold text-gold md:text-7xl">
          Secure Your Evening
        </h2>
        <p className="mt-6 leading-8 text-gold-light/75">
          De Amalux is reservation-only. Submit your request and our host will
          contact you personally to confirm the details of your evening.
        </p>

        {submitted ? (
          <div className="mt-12 border border-gold/30 bg-surface/80 p-8 font-display text-3xl leading-snug text-diamond">
            ◆ Your request has been received. We will be in touch to confirm
            your evening.
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-12 space-y-7 text-left">
            <FieldError message={errors.fullName?.message} />
            <input
              {...register("fullName")}
              placeholder="Full Name"
              className="line-field"
            />

            <FieldError message={errors.phone?.message} />
            <input
              {...register("phone")}
              placeholder="Phone Number"
              className="line-field"
            />

            <FieldError message={errors.preferredDate?.message} />
            <input
              {...register("preferredDate")}
              type="date"
              min={today}
              className="line-field"
            />

            <FieldError message={errors.guests?.message} />
            <select {...register("guests")} className="line-field">
              <option value="">Number of Guests</option>
              <option value="2">2</option>
              <option value="4">4</option>
              <option value="6">6</option>
              <option value="8">8</option>
              <option value="Private Suite">Private Suite</option>
            </select>

            <textarea
              {...register("occasion")}
              placeholder="Special Occasion"
              rows={4}
              className="line-field resize-none"
            />

            <button className="shimmer-button w-full bg-gold px-8 py-5 text-sm font-bold uppercase tracking-[0.26em] text-bg-primary transition duration-700 hover:bg-gold-light">
              Submit Request
            </button>
          </form>
        )}
      </AnimatedSection>
    </section>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-gold-light">{message}</p>;
}
