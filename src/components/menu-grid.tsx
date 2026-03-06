"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { categories, menuItems, type MenuCategoryId } from "@/data/menu";
import { FoodCard } from "./food-card";

type Props = {
  initialCategory?: MenuCategoryId | "all";
};

export function MenuGrid({ initialCategory = "all" }: Props) {
  const [active, setActive] = useState<MenuCategoryId | "all">(initialCategory);

  const filtered =
    active === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === active);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-base font-semibold tracking-wide">
          Explore the Menu
        </h2>
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            onClick={() => setActive("all")}
            className={`rounded-full border px-3 py-1.5 transition ${
              active === "all"
                ? "border-brand.orange bg-brand.orange text-white shadow-soft"
                : "border-black/5 bg-white/80 text-neutral-700 hover:bg-black/5 dark:border-white/10 dark:bg-black/40 dark:text-neutral-200 dark:hover:bg-white/10"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              className={`rounded-full border px-3 py-1.5 transition ${
                active === cat.id
                  ? "border-brand.orange bg-brand.orange text-white shadow-soft"
                  : "border-black/5 bg-white/80 text-neutral-700 hover:bg-black/5 dark:border-white/10 dark:bg-black/40 dark:text-neutral-200 dark:hover:bg-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

