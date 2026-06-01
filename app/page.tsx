"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BadgePercent,
  CheckCircle2,
  ChevronRight,
  Flame,
  Gift,
  Heart,
  MessageCircle,
  PackageCheck,
  Play,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Timer,
  WalletCards,
} from "lucide-react";

type Product = {
  name: string;
  category: string;
  price: string;
  oldPrice: string;
  badge: string;
  image: string;
  link: string;
};

type LinkItem = {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  href: string;
  tag: string;
};

const WHATSAPP_NUMBER = "6285161795577";

const PRODUCTS: Product[] = [
  {
    name: "Glow Set Daily Routine",
    category: "Beauty",
    price: "Rp159.000",
    oldPrice: "Rp229.000",
    badge: "Best seller",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=85",
    link: "https://shopee.co.id/affiliate-glow-set",
  },
  {
    name: "Mini Projector Room Setup",
    category: "Lifestyle",
    price: "Rp729.000",
    oldPrice: "Rp999.000",
    badge: "Viral pick",
    image:
      "https://images.unsplash.com/photo-1601944179066-29786cb9d32a?auto=format&fit=crop&w=1000&q=85",
    link: "https://shopee.co.id/affiliate-projector",
  },
  {
    name: "Smartwatch AMOLED Sport",
    category: "Gadget",
    price: "Rp799.000",
    oldPrice: "Rp1.099.000",
    badge: "Hot deal",
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1000&q=85",
    link: "https://shopee.co.id/affiliate-smartwatch",
  },
];

const LINKS: LinkItem[] = [
  {
    title: "Belanja Semua Produk",
    subtitle: "Katalog affiliate Shopee yang paling sering dicari.",
    icon: ShoppingBag,
    href: "https://shopee.co.id/",
    tag: "Shop",
  },
  {
    title: "Produk Viral TikTok",
    subtitle: "List produk yang enak buat konten review singkat.",
    icon: Play,
    href: "https://www.tiktok.com/",
    tag: "TikTok",
  },
  {
    title: "IG Shop Highlight",
    subtitle: "Lihat koleksi terbaru dari story dan reels.",
    icon: Store,
    href: "https://www.instagram.com/",
    tag: "IG",
  },
  {
    title: "Voucher & Flash Sale",
    subtitle: "Cek diskon cepat sebelum checkout.",
    icon: BadgePercent,
    href: "https://shopee.co.id/",
    tag: "Promo",
  },
  {
    title: "Bundle Rekomendasi",
    subtitle: "Paket produk biar checkout lebih worth it.",
    icon: Gift,
    href: "https://shopee.co.id/",
    tag: "Bundle",
  },
];

const CATEGORIES = ["Semua", "Beauty", "Lifestyle", "Gadget"];

function buildWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function BioLinkProDemo() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "Semua") {
      return PRODUCTS;
    }

    return PRODUCTS.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <div className="pointer-events-none fixed bottom-4 right-4 z-50 rounded border border-white/15 bg-black/70 px-3 py-2 text-xs font-black uppercase text-white/60 backdrop-blur">
        demo by mowen.solutions
      </div>

      <section className="mx-auto grid min-h-screen max-w-7xl gap-6 px-4 py-5 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <aside className="flex flex-col justify-between overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
          <div className="relative min-h-[42vh] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85"
              alt="Creator storefront fashion editorial"
              className="absolute inset-0 h-full w-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="mb-3 inline-flex items-center gap-2 rounded bg-emerald-300 px-3 py-1 text-xs font-black uppercase text-black">
                <Sparkles className="h-4 w-4" />
                Bio Link Pro
              </p>
              <h1 className="text-5xl font-black leading-none tracking-tight sm:text-6xl">
                Satu link buat semua jualan.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/75">
                Dibuat untuk affiliate, TikTok seller, dan IG shop yang butuh
                link di bio terasa premium, cepat dipilih, dan gampang closing.
              </p>
            </div>
          </div>

          <div className="grid gap-3 p-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {[
              ["18.4k", "link clicks"],
              ["4.9", "shop rating"],
              ["24 jam", "fast reply"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg bg-black/25 p-4">
                <p className="text-2xl font-black">{value}</p>
                <p className="mt-1 text-xs font-bold uppercase text-white/50">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </aside>

        <section className="grid gap-6 lg:grid-rows-[auto_1fr]">
          <header className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-emerald-300 text-2xl font-black text-black">
                  MP
                </div>
                <div>
                  <p className="flex items-center gap-2 text-sm font-bold text-emerald-200">
                    <CheckCircle2 className="h-4 w-4" />
                    Creator storefront aktif
                  </p>
                  <h2 className="text-2xl font-black">Mowen Picks Daily</h2>
                  <p className="text-sm text-white/60">
                    Affiliate finds, viral products, dan order via WhatsApp.
                  </p>
                </div>
              </div>

              <a
                href={buildWhatsAppLink(
                  "Halo kak, aku mau tanya produk rekomendasi dari bio link.",
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-300 px-5 py-4 text-sm font-black uppercase text-black transition hover:bg-white"
              >
                <MessageCircle className="h-4 w-4" />
                Chat WA
              </a>
            </div>
          </header>

          <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase text-emerald-200">
                      Main links
                    </p>
                    <h3 className="mt-1 text-xl font-black">
                      Tombol yang sering diklik
                    </h3>
                  </div>
                  <Search className="h-5 w-5 text-white/40" />
                </div>

                <div className="space-y-3">
                  {LINKS.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-3 rounded-lg border border-white/10 bg-black/25 p-4 transition hover:border-emerald-200/50 hover:bg-white/10"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-black">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="truncate font-black">{item.title}</h4>
                          <span className="rounded bg-emerald-300/15 px-2 py-1 text-xs font-black uppercase text-emerald-100">
                            {item.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-5 text-white/60">
                          {item.subtitle}
                        </p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-white/35 transition group-hover:translate-x-1 group-hover:text-emerald-200" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Timer,
                    title: "Flash sale ready",
                    body: "Slot promo bisa diganti cepat sesuai campaign harian.",
                  },
                  {
                    icon: WalletCards,
                    title: "Payment friendly",
                    body: "CTA bisa diarahkan ke Shopee, TikTok Shop, atau WhatsApp.",
                  },
                ].map((item) => (
                  <article
                    key={item.title}
                    className="rounded-lg border border-white/10 bg-white/[0.04] p-4"
                  >
                    <item.icon className="h-5 w-5 text-emerald-200" />
                    <h4 className="mt-3 font-black">{item.title}</h4>
                    <p className="mt-2 text-sm leading-5 text-white/60">
                      {item.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-black uppercase text-emerald-200">
                      Product highlight
                    </p>
                    <h3 className="mt-1 text-xl font-black">
                      Produk yang dipush hari ini
                    </h3>
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {CATEGORIES.map((category) => (
                      <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`shrink-0 rounded-lg border px-3 py-2 text-xs font-black uppercase transition ${
                          activeCategory === category
                            ? "border-emerald-300 bg-emerald-300 text-black"
                            : "border-white/10 bg-black/25 text-white/60 hover:text-white"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3">
                  {filteredProducts.map((product) => (
                    <button
                      key={product.name}
                      onClick={() => setSelectedProduct(product)}
                      className={`grid grid-cols-[92px_1fr] gap-3 rounded-lg border p-3 text-left transition ${
                        selectedProduct.name === product.name
                          ? "border-emerald-200 bg-emerald-200/10"
                          : "border-white/10 bg-black/25 hover:border-white/25"
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-24 w-full rounded object-cover"
                      />
                      <div>
                        <p className="text-xs font-black uppercase text-emerald-200">
                          {product.badge}
                        </p>
                        <h4 className="mt-1 font-black leading-tight">
                          {product.name}
                        </h4>
                        <p className="mt-2 text-sm text-white/40 line-through">
                          {product.oldPrice}
                        </p>
                        <p className="text-xl font-black">{product.price}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <article className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={selectedProduct.image}
                    alt={`${selectedProduct.name} selected`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute left-4 top-4 rounded bg-black px-3 py-1 text-xs font-black uppercase">
                    {selectedProduct.category}
                  </div>
                  <button className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-lg bg-white text-black">
                    <Heart className="h-5 w-5" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xs font-black uppercase text-emerald-200">
                      {selectedProduct.badge}
                    </p>
                    <h3 className="mt-1 text-3xl font-black leading-tight">
                      {selectedProduct.name}
                    </h3>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-sm text-white/40 line-through">
                        {selectedProduct.oldPrice}
                      </p>
                      <p className="text-3xl font-black">
                        {selectedProduct.price}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="flex items-center gap-1 text-sm font-black text-emerald-200">
                        <Star className="h-4 w-4" />
                        4.9/5
                      </p>
                      <p className="mt-1 text-xs text-white/50">high intent click</p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <a
                      href={selectedProduct.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-300 px-4 py-3 text-sm font-black uppercase text-black transition hover:bg-white"
                    >
                      Beli sekarang
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={buildWhatsAppLink(
                        `Halo kak, aku mau tanya produk ${selectedProduct.name}.`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-black/25 px-4 py-3 text-sm font-black uppercase text-white transition hover:bg-white/10"
                    >
                      Tanya WA
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-28 sm:px-6 lg:px-8">
        <div className="grid gap-4 rounded-lg border border-emerald-200/25 bg-emerald-200/10 p-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="flex items-center gap-2 text-xs font-black uppercase text-emerald-100">
              <Store className="h-4 w-4" />
              Demo Bio Link / Linktree Pro
            </p>
            <h2 className="mt-2 text-3xl font-black">
              Ganti brand, link, produk, kategori, dan WhatsApp sesuai seller.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
              Cocok untuk affiliate, TikTok seller, IG shop, reseller, personal
              brand, atau katalog produk kecil yang butuh satu link lebih niat.
            </p>
          </div>
          <a
            href={buildWhatsAppLink(
              "Halo kak, aku mau order Bio Link Pro seperti demo ini.",
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-4 text-sm font-black uppercase text-black transition hover:bg-emerald-200"
          >
            <PackageCheck className="h-4 w-4" />
            Order custom
          </a>
        </div>
      </section>
    </main>
  );
}
