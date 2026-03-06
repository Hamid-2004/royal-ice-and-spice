"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="pb-16 pt-10">
      <div className="container-page space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl space-y-3"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand.orange">
            Contact
          </p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Visit or reach Royal Ice &amp; Spice.
          </h1>
          <p className="text-sm text-neutral-700 dark:text-neutral-300">
            Call ahead for reservations, directions or takeaway orders. We&apos;re
            open late so you can drop by after work, shopping or a long drive.
          </p>
        </motion.div>

        <section className="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] md:items-start">
          <div className="space-y-6 text-sm">
            <div className="card-surface space-y-3 p-5">
              <h2 className="text-base font-semibold tracking-wide">
                Restaurant Details
              </h2>
              <div className="space-y-2 text-xs">
                <div>
                  <p className="font-medium text-neutral-800 dark:text-neutral-100">
                    Address
                  </p>
                  <p className="text-neutral-700 dark:text-neutral-300">
                    Plot-1C, SMCHS Block A, Sindhi Muslim Cooperative Housing
                    Society (SMCHS), Karachi, Pakistan.
                  </p>
                </div>
                <div>
                  <p className="font-medium text-neutral-800 dark:text-neutral-100">
                    Phone
                  </p>
                  <a
                    href="tel:+9221111002111"
                    className="text-brand.orange hover:underline"
                  >
                    (021) 111 002 111
                  </a>
                </div>
                <div>
                  <p className="font-medium text-neutral-800 dark:text-neutral-100">
                    Opening Hours
                  </p>
                  <p className="text-neutral-700 dark:text-neutral-300">
                    Open daily until 1 AM.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2 text-xs">
                <a
                  href="tel:+9221111002111"
                  className="rounded-full bg-brand.brown px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand.cream shadow-soft transition hover:bg-brand.orange"
                >
                  Call Now
                </a>
                <a
                  href="https://maps.google.com/?q=Royal+Ice+%26+Spice+SMCHS+Karachi"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-brand.brown/30 bg-transparent px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand.brown transition hover:border-brand.orange hover:text-brand.orange dark:border-white/20 dark:text-neutral-100"
                >
                  Get Directions
                </a>
              </div>
            </div>

            <div className="card-surface space-y-3 p-5">
              <h2 className="text-base font-semibold tracking-wide">
                Social Media
              </h2>
              <p className="text-xs text-neutral-700 dark:text-neutral-300">
                Follow Royal Ice &amp; Spice for new deals, seasonal specials
                and behind-the-scenes glimpses from the kitchen.
              </p>
              <div className="flex gap-4 text-xs">
                <a
                  href="https://www.instagram.com/royaliceandspice/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium text-neutral-800 transition hover:border-brand.orange hover:text-brand.orange dark:border-white/20 dark:text-neutral-100"
                >
                  <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://www.facebook.com/ROYALICE.SPICE/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium text-neutral-800 transition hover:border-brand.orange hover:text-brand.orange dark:border-white/20 dark:text-neutral-100"
                >
                  <span className="h-2 w-2 rounded-full bg-[#1877F2]" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
              <p>
                For catering, events or corporate booking enquiries, you can
                call during business hours or send a message via social media.
              </p>
            </div>
          </div>

          <div className="card-surface overflow-hidden">
            <iframe
              title="Royal Ice & Spice Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.2526412128387!2d67.05888487588669!3d24.855876845927232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e89ae13703f%3A0x8b28cb60ba4abf0!2sRoyal%20Ice%20%26%20Spice!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              loading="lazy"
              allowFullScreen
              className="h-80 w-full border-0"
            />
          </div>
        </section>

        <section className="card-surface p-5 text-xs">
          <h2 className="text-sm font-semibold tracking-wide">
            Need help finding us?
          </h2>
          <p className="mt-1 text-neutral-700 dark:text-neutral-300">
            Mention &quot;Royal Ice &amp; Spice in SMCHS, near Shahrah-e-Faisal&quot;
            to your driver or ride-hailing app for accurate directions.
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="rounded-full border border-black/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-800 transition hover:border-brand.orange hover:text-brand.orange dark:border-white/20 dark:text-neutral-100"
            >
              Learn more about us
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

