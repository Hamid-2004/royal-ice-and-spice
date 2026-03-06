"use client";

import { motion } from "framer-motion";
import { useCartStore } from "@/store/cart-store";
import { CartItem } from "@/components/cart-item";
import Link from "next/link";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="pb-16 pt-10">
      <div className="container-page space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand.orange">
              Your Order
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Cart
            </h1>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              Review your selected dishes before placing your order. You can
              adjust quantities or remove items any time.
            </p>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="self-start rounded-full border border-black/10 px-4 py-2 text-xs font-medium text-neutral-700 transition hover:border-brand.orange hover:text-brand.orange dark:border-white/15 dark:text-neutral-200"
            >
              Clear Cart
            </button>
          )}
        </motion.div>

        {items.length === 0 ? (
          <div className="card-surface flex flex-col items-start gap-3 p-6 text-sm">
            <p className="font-medium">Your cart is empty.</p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              Explore our BBQ platters, Chinese favourites, burgers and desserts,
              then add dishes to your cart to begin an order.
            </p>
            <Link
              href="/menu"
              className="mt-1 rounded-full bg-brand.brown px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand.cream shadow-soft transition hover:bg-brand.orange"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div className="space-y-4">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            <aside className="card-surface h-fit space-y-4 p-6 text-sm">
              <h2 className="text-base font-semibold tracking-wide">
                Bill Summary
              </h2>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span>Items total</span>
                  <span>PKR {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>Service &amp; taxes (approx.)</span>
                  <span>PKR {(total * 0.13).toFixed(0)}</span>
                </div>
              </div>
              <div className="mt-1 flex items-center justify-between border-t border-black/5 pt-3 text-sm font-semibold dark:border-white/10">
                <span>Estimated total</span>
                <span>
                  PKR {(total * 1.13).toLocaleString(undefined, {
                    maximumFractionDigits: 0
                  })}
                </span>
              </div>

              <button
                type="button"
                disabled={items.length === 0}
                className="mt-3 w-full rounded-full bg-brand.brown px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand.cream shadow-soft transition hover:bg-brand.orange disabled:cursor-not-allowed disabled:opacity-60"
              >
                Proceed to Checkout (Coming Soon)
              </button>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                This is a demo checkout for Royal Ice &amp; Spice. Online
                payment and live order tracking can be integrated later.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

