import type { Metadata } from "next";
import "./globals.css";
import { Playfair_Display, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

function getSiteUrl() {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);
  return envUrl ?? "https://royal-ice-and-spice.vercel.app";
}

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Royal Ice & Spice | Karachi Restaurant",
    template: "%s | Royal Ice & Spice"
  },
  description:
    "Royal Ice & Spice is a popular family restaurant in SMCHS Karachi, known for BBQ platters, masala broast, burgers, Chinese and desserts.",
  openGraph: {
    title: "Royal Ice & Spice – Classic taste, refined dining",
    description:
      "Experience warm, nostalgic Karachi flavours with a refined dining ambience at Royal Ice & Spice in Sindhi Muslim Society.",
    url: getSiteUrl(),
    siteName: "Royal Ice & Spice",
    type: "website",
    locale: "en_PK",
    images: [
      {
        url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Royal Ice & Spice restaurant interior"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Royal Ice & Spice | Karachi",
    description:
      "Classic taste with a refined dining experience in Sindhi Muslim Society, Karachi.",
    images: [
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80"
    ]
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${inter.variable}`}
    >
      <body className="font-[var(--font-inter)]">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

