"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Menu, X, Moon, Sun, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/cart", label: "Cart" }
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const itemCount = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const currentTheme = theme ?? resolvedTheme ?? "system";

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[var(--background)]/90 backdrop-blur dark:border-white/5">
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand.brown text-sm font-semibold text-brand.gold shadow-soft">
            RI
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-wide">
              Royal Ice & Spice
            </span>
            <span className="text-[11px] text-neutral-500 dark:text-neutral-400">
              Karachi, Since 1980
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-4 text-sm">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative rounded-full px-3 py-1 transition hover:bg-black/5 dark:hover:bg-white/10",
                      isActive && "text-brand.orange"
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-brand.orange" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/cart"
            className="flex items-center gap-2 rounded-full bg-brand.brown px-3 py-1.5 text-xs font-medium text-brand.cream shadow-soft transition hover:bg-brand.orange"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart</span>
            {itemCount > 0 && (
              <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-brand.gold/90 px-1 text-[11px] text-brand.brown">
                {itemCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="Toggle theme"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/5 bg-white/70 text-xs shadow-soft transition hover:bg-black/5 dark:border-white/10 dark:bg-black/40 dark:hover:bg-white/10"
            onClick={() =>
              mounted &&
              setTheme(
                currentTheme === "dark" || resolvedTheme === "dark"
                  ? "light"
                  : "dark"
              )
            }
          >
            {mounted && (resolvedTheme === "dark" || theme === "dark") ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/5 bg-white/70 text-xs shadow-soft transition hover:bg-black/5 dark:border-white/10 dark:bg-black/40 dark:hover:bg-white/10"
            onClick={() =>
              mounted &&
              setTheme(
                currentTheme === "dark" || resolvedTheme === "dark"
                  ? "light"
                  : "dark"
              )
            }
          >
            {mounted && (resolvedTheme === "dark" || theme === "dark") ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            aria-label="Toggle navigation"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/5 bg-white/80 text-xs shadow-soft transition hover:bg-black/5 dark:border-white/10 dark:bg-black/40 dark:hover:bg-white/10"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-black/5 bg-[var(--background)]/95 shadow-soft dark:border-white/10 md:hidden">
          <div className="container-page py-3">
            <ul className="flex flex-col gap-1 text-sm">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-3 py-2 transition hover:bg-black/5 dark:hover:bg-white/10",
                        isActive && "text-brand.orange"
                      )}
                    >
                      <span>{link.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}

