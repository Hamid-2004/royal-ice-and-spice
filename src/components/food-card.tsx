\"use client\";

import Image from \"next/image\";
import { motion } from \"framer-motion\";
import type { MenuItem } from \"@/data/menu\";
import { useCartStore } from \"@/store/cart-store\";

type Props = {
  item: MenuItem;
};

export function FoodCard({ item }: Props) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.35 }}
      className=\"card-surface flex flex-col overflow-hidden\"
    >
      <div className=\"relative h-52 w-full overflow-hidden\">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className=\"h-full w-full object-cover transition duration-500 hover:scale-105\"
          sizes=\"(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw\"
        />
        <div className=\"pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/10\" />
        <div className=\"absolute left-4 top-4 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white/90 backdrop-blur\">
          PKR {item.price.toLocaleString()}
        </div>
      </div>
      <div className=\"flex flex-1 flex-col gap-2 p-4\">
        <div>
          <h3 className=\"text-sm font-semibold tracking-wide\">
            {item.name}
          </h3>
          <p className=\"mt-1 text-xs text-neutral-600 dark:text-neutral-400\">
            {item.description}
          </p>
        </div>
        <div className=\"mt-auto flex items-center justify-between pt-2\">
          <p className=\"text-xs font-medium text-brand.orange\">
            ~ PKR {item.price.toLocaleString()} per serving
          </p>
          <button
            type=\"button\"
            onClick={() => addItem(item)}
            className=\"rounded-full bg-brand.brown px-3 py-1.5 text-[11px] font-medium text-brand.cream shadow-soft transition hover:bg-brand.orange\"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.article>
  );
}

