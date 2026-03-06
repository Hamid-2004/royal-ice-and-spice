"use client";

import { MenuGrid } from "@/components/menu-grid";
import { motion } from "framer-motion";

export default function MenuPage() {
  return (
    <div className="pb-16 pt-10">
      <div className="container-page space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl space-y-3"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand.orange">
            The Menu
          </p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            From BBQ platters to kunafa &amp; shakes.
          </h1>
          <p className="text-sm text-neutral-700 dark:text-neutral-300">
            A carefully balanced menu of Pakistani BBQ, Chinese gravies, burgers,
            sandwiches, steaks and indulgent desserts — ideal for friends,
            families and late-night cravings.
          </p>
        </motion.div>

        <MenuGrid />
      </div>
    </div>
  );
}

