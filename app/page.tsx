"use client";

import {
  ClothingRailHero,
  type RailGarment,
} from "@/components/flourish/product-rail-gallery";

const products: RailGarment[] = [
  {
    id: "1",
    name: "Green T-Shirt",
    kind: "tee",
    color: "#25483B",
    tag: "₹999",
    description: "Premium cotton T-shirt",
    details: ["100% Cotton", "Oversized Fit"],
  },
  {
    id: "2",
    name: "Black Hoodie",
    kind: "hoodie",
    color: "#202124",
    tag: "₹1499",
    description: "Premium heavyweight hoodie",
    details: ["Soft Fabric", "Relaxed Fit"],
  },
  {
    id: "3",
    name: "Grey Sweatshirt",
    kind: "knit",
    color: "#96989B",
    tag: "₹1299",
  },
  {
    id: "4",
    name: "Navy Jacket",
    kind: "jacket",
    color: "#182536",
    tag: "₹1999",
  },
  {
    id: "5",
    name: "White Shirt",
    kind: "shirt",
    color: "#E5E2DB",
    tag: "₹1199",
  },
  {
    id: "6",
    name: "Beige Coat",
    kind: "coat",
    color: "#B29B7D",
    tag: "₹2499",
  },
];

export default function Home() {
  return (
    <main className="min-h-[100svh] w-full overflow-hidden bg-[#e9dce3] text-[#202321]">

      {/* Navbar */}
      <header className="flex h-16 items-center justify-between border-b border-black/10 bg-[#f2e9ed] px-5 sm:px-12">

        <h1 className="text-xl font-black italic tracking-tighter sm:text-3xl">
          STREET.
        </h1>

        <div className="flex items-center gap-5 sm:gap-7">

          {/* Search */}
          <button aria-label="Search">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>
          </button>

          {/* Account */}
          <button aria-label="Account">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="12" cy="7" r="4" />
              <path d="M4 21v-2a8 8 0 0 1 16 0v2Z" />
            </svg>
          </button>

          {/* Shopping Bag */}
          <button aria-label="Shopping bag">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="4" y="7" width="16" height="14" rx="2" />
              <path d="M9 9V5a3 3 0 0 1 6 0v4" />
            </svg>
          </button>

          {/* Menu */}
          <button aria-label="Menu">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>

        </div>
      </header>

      {/* Interactive Clothing Slider */}
      <ClothingRailHero
        items={products}
        eyebrow="NEW COLLECTION | PREMIUM STREETWEAR"
        caption="Tap a piece to turn it. Tap again to look closer."
        hanger="matte"
        autoplay={false}
        className="w-full"
        action={
          <button className="border-b border-black/60 pb-1 text-[10px] font-medium sm:text-sm">
            Shop the Collection →
          </button>
        }
      />

    </main>
  );
}