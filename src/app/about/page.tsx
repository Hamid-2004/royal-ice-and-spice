"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="pb-16 pt-10">
      <div className="container-page space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-start"
        >
          <div className="space-y-4 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand.orange">
              Our Story
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              A Karachi family restaurant since 1980.
            </h1>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              Royal Ice &amp; Spice is a popular family restaurant in Sindhi
              Muslim Cooperative Housing Society (SMCHS), Karachi. For over four
              decades, it has been home to gatherings, post-match meals, and
              late-night chai conversations.
            </p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              Known for generous BBQ platters, masala broast, burgers, Chinese
              gravies, club sandwiches and desserts, the restaurant blends
              nostalgic Karachi flavours with a warm, modern interior.
            </p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              Whether it&apos;s a casual dinner with friends, a family
              celebration, or a relaxed solo meal, Royal Ice &amp; Spice offers
              an ambience that feels both familiar and special.
            </p>
          </div>

          <div className="space-y-4">
            <div className="relative h-56 overflow-hidden rounded-2xl border border-black/5 bg-black/70 shadow-soft dark:border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1536964549204-655d2a431434?auto=format&fit=crop&w=1200&q=80"
                alt="Cozy restaurant interior with warm lights"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 28vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-4 left-4 text-xs text-white">
                <p className="text-[11px] uppercase tracking-[0.23em] text-white/80">
                  Sindhi Muslim Society
                </p>
                <p className="mt-1 text-sm font-medium">
                  Warm lighting and comfortable seating designed for long
                  conversations and shared platters.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <section className="space-y-4">
          <h2 className="text-base font-semibold tracking-wide">
            Interior Glimpses
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1541377826380-9fd636f543c1?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80"
            ].map((src, idx) => (
              <div
                key={src}
                className="relative h-44 overflow-hidden rounded-2xl border border-black/5 bg-black/60 shadow-soft dark:border-white/10"
              >
                <Image
                  src={src}
                  alt={`Restaurant interior ${idx + 1}`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 25vw, 100vw"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.1fr)] md:items-center">
          <div className="space-y-3 text-sm">
            <h2 className="text-base font-semibold tracking-wide">
              Find us in SMCHS, Karachi
            </h2>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              Plot-1C, Block A, Sindhi Muslim Cooperative Housing Society
              (SMCHS), Karachi, Pakistan.
            </p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              Easily accessible from Shahrah-e-Faisal, Tariq Road and PECHS,
              with ample nearby parking options.
            </p>
          </div>
          <div className="card-surface overflow-hidden">
            <iframe
              title="Royal Ice & Spice Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.2526412128387!2d67.05888487588669!3d24.855876845927232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e89ae13703f%3A0x8b28cb60ba4abf0!2sRoyal%20Ice%20%26%20Spice!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              loading="lazy"
              allowFullScreen
              className="h-64 w-full border-0"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

