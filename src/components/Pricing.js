const TIERS = [
  {
    name: "Studio",
    id: "tier-studio",
    price: "850K",
    desc: "The perfect entry into luxury living. Thoughtfully designed open-plan spaces with premium finishes.",
    features: [
      "550-750 sq ft living space",
      "Floor-to-ceiling windows",
      "Italian marble bathroom",
      "Smart home integration",
      "1 parking space",
    ],
    featured: false,
  },
  {
    name: "Penthouse",
    id: "tier-penthouse",
    price: "3.2M",
    desc: "Expansive sky-level residences with private terraces and panoramic views of the entire cityscape.",
    features: [
      "2,800-4,200 sq ft living space",
      "Private wraparound terrace",
      "Chef's kitchen with Sub-Zero",
      "Primary suite with spa bath",
      "Wine cellar & tasting room",
      "3 parking spaces",
      "Dedicated concierge",
    ],
    featured: true,
    badge: "Most Popular",
  },
  {
    name: "Estate",
    id: "tier-estate",
    price: "8.5M",
    desc: "The pinnacle of APEX living. Full-floor residences with unmatched privacy, space, and bespoke luxury.",
    features: [
      "6,000+ sq ft full floor",
      "360-degree panoramic views",
      "Private elevator entrance",
      "Custom interior design package",
      "Home theater & gallery",
      "Staff quarters",
      "5 parking spaces",
      "24/7 private butler",
    ],
    featured: false,
  },
];

const CHECK_SVG = `<svg class="h-5 w-5 flex-none text-accent" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
  <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" />
</svg>`;

export function render() {
  const cards = TIERS.map(
    (t) => `
    <div class="reveal rounded-3xl p-8 xl:p-10 ${
      t.featured
        ? "bg-white/[0.04] ring-2 ring-accent/40"
        : "ring-1 ring-white/[0.07]"
    }">
      <div class="flex items-center justify-between gap-x-4">
        <h3 id="${t.id}" class="text-lg font-display font-semibold leading-8 text-white">${t.name}</h3>
        ${
          t.badge
            ? `<span class="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent ring-1 ring-inset ring-accent/25">${t.badge}</span>`
            : ""
        }
      </div>
      <p class="mt-4 text-sm leading-6 text-white/40">${t.desc}</p>
      <p class="mt-6 flex items-baseline gap-x-1">
        <span class="text-xs text-white/40 font-medium">from</span>
        <span class="text-4xl font-display font-bold tracking-tight text-white ml-2">$${t.price}</span>
      </p>
      <a href="#contact" aria-describedby="${t.id}"
        class="mt-8 block rounded-lg py-2.5 px-4 text-center text-sm font-display font-semibold uppercase tracking-wider transition-all duration-300
        ${
          t.featured
            ? "bg-accent text-zinc-950 hover:bg-accent-light shadow-lg shadow-accent/10"
            : "bg-white/[0.06] text-white hover:bg-white/[0.1] ring-1 ring-white/[0.1]"
        }">
        Schedule Viewing
      </a>
      <ul role="list" class="mt-8 space-y-3 text-sm leading-6 text-white/50 xl:mt-10">
        ${t.features.map((f) => `<li class="flex gap-x-3">${CHECK_SVG} ${f}</li>`).join("")}
      </ul>
    </div>`,
  ).join("");

  return `
  <section id="pricing" class="relative py-28 sm:py-36">
    <div class="mx-auto max-w-7xl px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center reveal">
        <p class="text-sm font-display font-semibold uppercase tracking-[0.2em] text-accent">Residences</p>
        <h2 class="mt-3 text-3xl font-display font-bold tracking-tight text-white sm:text-4xl">
          Find your perfect home in the sky
        </h2>
        <p class="mt-5 text-base leading-7 text-white/40">
          Three distinct collections, each offering an unparalleled standard of luxury and refinement.
        </p>
      </div>

      <div class="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-6 lg:mx-0 lg:max-w-none lg:grid-cols-3 stagger-children">
        ${cards}
      </div>
    </div>
  </section>`;
}

export function init() {}
