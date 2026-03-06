"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MenuGrid } from "@/components/menu-grid";
import { menuItems } from "@/data/menu";
import { useCartStore } from "@/store/cart-store";

export default function HomePage() {
  const featured = menuItems.filter((item) => item.featured);
  const addItem = useCartStore((s) => s.addItem);

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-10 sm:pt-14">
        <div className="container-page relative grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand.orange">
              Royal Ice &amp; Spice · Karachi
            </p>
            <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Classic taste with a{" "}
              <span className="text-brand.orange">
                refined dining experience
              </span>
              .
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              Since 1980, Royal Ice &amp; Spice has been a Karachi favourite in
              Sindhi Muslim Society — from sizzling BBQ platters and masala
              broast to signature burgers and kunafa desserts, served in a warm
              family ambience.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/menu"
                className="rounded-full bg-brand.brown px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand.cream shadow-soft transition hover:bg-brand.orange"
              >
                View Menu
              </Link>
              <Link
                href="/cart"
                className="rounded-full border border-brand.brown/30 bg-transparent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand.brown transition hover:border-brand.orange hover:text-brand.orange dark:border-white/20 dark:text-neutral-100"
              >
                Order Now
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-neutral-600 dark:text-neutral-400">
              <span>SMCHS, Karachi · Plot-1C, Block A</span>
              <span className="h-1 w-1 rounded-full bg-neutral-400" />
              <span>Open daily until 1 AM</span>
              <span className="h-1 w-1 rounded-full bg-neutral-400" />
              <span>Price range: PKR 1,000 – 2,000 per person</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative h-[320px] overflow-hidden rounded-3xl border border-black/5 bg-black/80 shadow-soft dark:border-white/10"
          >
            <Image
              src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80"
              alt="Restaurant interior with warm lighting"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-sm text-white">
              <p className="text-xs uppercase tracking-[0.23em] text-white/70">
                Inside Royal Ice &amp; Spice
              </p>
              <p className="mt-1 text-sm font-medium">
                Warm lighting, cosy tables and the aroma of charcoal BBQ —
                designed for late-night conversations and family dinners.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-page space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4 }}
            className="grid gap-6 md:grid-cols-3"
          >
            <div className="card-surface p-5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand.orange">
                Since 1980
              </p>
              <h2 className="mt-3 text-base font-semibold">
                A Karachi family classic
              </h2>
              <p className="mt-2 text-xs text-neutral-700 dark:text-neutral-300">
                From late-night chai plans to full-course dinners, Royal Ice
                &amp; Spice has been part of Karachi&apos;s food memories for
                decades.
              </p>
            </div>
            <div className="card-surface p-5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand.orange">
                Favourites
              </p>
              <h2 className="mt-3 text-base font-semibold">
                Masala broast to kunafa
              </h2>
              <p className="mt-2 text-xs text-neutral-700 dark:text-neutral-300">
                Famous for masala broast, BBQ platters, club sandwiches and
                rich desserts like kunafa &amp; cheesecake.
              </p>
            </div>
            <div className="card-surface p-5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand.orange">
                Location
              </p>
              <h2 className="mt-3 text-base font-semibold">
                Heart of SMCHS, Karachi
              </h2>
              <p className="mt-2 text-xs text-neutral-700 dark:text-neutral-300">
                Easily accessible from Shahrah-e-Faisal and Tariq Road, with
                late-night service till 1 AM.
              </p>
            </div>
          </motion.div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold tracking-wide">
                Featured Favourites
              </h2>
              <Link
                href="/menu"
                className="text-xs text-brand.orange underline-offset-4 hover:underline"
              >
                View full menu
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((item) => (
                <article
                  key={item.id}
                  className="card-surface flex flex-col overflow-hidden"
                >
                  <div className="relative h-44 w-full overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    />
                    <div className="absolute left-4 top-4 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white/90 backdrop-blur">
                      Signature
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <div>
                      <h3 className="text-sm font-semibold tracking-wide">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                        PKR {item.price.toLocaleString()}
                      </p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                        BBQ · Burgers · Desserts
                      </p>
                      <button
                        type="button"
                        onClick={() => addItem(item)}
                        className="rounded-full bg-brand.brown px-3 py-1.5 text-[11px] font-medium text-brand.cream shadow-soft transition hover:bg-brand.orange"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div id="menu" className="pt-4">
            <MenuGrid initialCategory="all" />
          </div>
        </div>
      </section>
    </>
  );
}

