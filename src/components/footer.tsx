import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-black/5 bg-brand.cream/60 py-10 text-sm dark:border-white/10 dark:bg-black/40">
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <h3 className="text-base font-semibold tracking-wide">
            Royal Ice &amp; Spice
          </h3>
          <p className="max-w-xs text-xs text-neutral-600 dark:text-neutral-400">
            Plot-1C, SMCHS Block A, Sindhi Muslim Cooperative Housing Society,
            Karachi, Pakistan.
          </p>
          <p className="text-xs text-neutral-700 dark:text-neutral-300">
            Phone: <a href="tel:+9221111002111">(021) 111 002 111</a>
          </p>
          <p className="text-xs text-neutral-700 dark:text-neutral-300">
            Open daily until 1 AM.
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
            Quick Links
          </h4>
          <div className="flex flex-wrap gap-3 text-xs text-neutral-700 dark:text-neutral-300">
            <Link href="/" className="hover:text-brand.orange">
              Home
            </Link>
            <Link href="/menu" className="hover:text-brand.orange">
              Menu
            </Link>
            <Link href="/about" className="hover:text-brand.orange">
              About
            </Link>
            <Link href="/contact" className="hover:text-brand.orange">
              Contact
            </Link>
            <Link href="/cart" className="hover:text-brand.orange">
              Cart
            </Link>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
            Social
          </h4>
          <div className="flex gap-4 text-xs text-neutral-700 dark:text-neutral-200">
            <a
              href="https://www.instagram.com/royaliceandspice/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-brand.orange"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/ROYALICE.SPICE/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-brand.orange"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="container-page mt-8 border-t border-black/5 pt-4 text-[11px] text-neutral-500 dark:border-white/10 dark:text-neutral-400">
        <p>
          © {new Date().getFullYear()} Royal Ice &amp; Spice. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}

