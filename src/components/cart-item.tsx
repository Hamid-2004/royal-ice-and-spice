"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartItem as CartItemType } from "@/store/cart-store";
import { useCartStore } from "@/store/cart-store";

type Props = {
  item: CartItemType;
};

export function CartItem({ item }: Props) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const handleChange = (delta: number) => {
    const next = item.quantity + delta;
    updateQuantity(item.id, next);
  };

  return (
    <div className="card-surface flex gap-4 p-4">
      <div className="relative h-20 w-24 overflow-hidden rounded-xl">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className="object-cover"
          sizes="96px"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold">{item.name}</h3>
            <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400">
              PKR {item.price.toLocaleString()} each
            </p>
          </div>
          <button
            type="button"
            aria-label="Remove from cart"
            onClick={() => removeItem(item.id)}
            className="rounded-full bg-black/5 p-1 text-neutral-500 transition hover:bg-black/10 dark:bg-white/5 dark:text-neutral-300 dark:hover:bg-white/10"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-2 py-1 text-xs shadow-soft dark:border-white/10 dark:bg-black/40">
            <button
              type="button"
              className="rounded-full p-1 hover:bg-black/5 dark:hover:bg-white/10"
              onClick={() => handleChange(-1)}
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="min-w-[1.5rem] text-center">{item.quantity}</span>
            <button
              type="button"
              className="rounded-full p-1 hover:bg-black/5 dark:hover:bg-white/10"
              onClick={() => handleChange(1)}
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <p className="text-xs font-semibold">
            PKR {(item.price * item.quantity).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}

