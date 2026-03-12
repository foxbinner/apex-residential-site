const FEATURES = [
  {
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3H21m-3.75 3H21" /></svg>`,
    title: "Sky-High Architecture",
    desc: "Rising 82 floors above the city, APEX redefines the skyline with a sculptural silhouette designed by world-renowned architects.",
  },
  {
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" /></svg>`,
    title: "Bespoke Interiors",
    desc: "Hand-selected Italian marble, custom millwork, and designer fixtures create spaces that are as unique as their inhabitants.",
  },
  {
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" /></svg>`,
    title: "Panoramic Views",
    desc: "Floor-to-ceiling glass walls offer unobstructed 360-degree views of the city, mountains, and waterfront from every residence.",
  },
  {
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" /></svg>`,
    title: "Private Security",
    desc: "24/7 concierge service, biometric access, and multi-layer security systems ensure absolute privacy and peace of mind.",
  },
  {
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>`,
    title: "Wellness & Spa",
    desc: "An entire floor dedicated to wellness featuring an infinity pool, thermal baths, yoga studios, and a state-of-the-art fitness center.",
  },
  {
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" /></svg>`,
    title: "Smart Living",
    desc: "Integrated smart home systems with climate control, lighting, security, and entertainment, all controllable from your device.",
  },
];

export function render() {
  const cards = FEATURES.map(
    (f, i) => `
    <div class="reveal group relative rounded-2xl bg-white/[0.02] p-8 ring-1 ring-inset ring-white/[0.06]
                hover:bg-white/[0.04] hover:ring-white/[0.1] transition-all duration-500"
         style="--child-index:${i}">
      <div class="flex items-center gap-4 mb-5">
        <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent
                    ring-1 ring-accent/20 group-hover:bg-accent/15 transition-colors duration-300">
          ${f.icon}
        </div>
        <h3 class="font-display font-semibold text-white text-base">${f.title}</h3>
      </div>
      <p class="text-sm leading-7 text-white/45">${f.desc}</p>
    </div>`
  ).join("");

  return `
  <section id="amenities" class="relative py-28 sm:py-36">
    <div class="mx-auto max-w-7xl px-6 lg:px-8">
      <!-- Section header -->
      <div class="mx-auto max-w-2xl text-center reveal">
        <p class="text-sm font-display font-semibold uppercase tracking-[0.2em] text-accent">World-Class Amenities</p>
        <h2 class="mt-3 text-3xl font-display font-bold tracking-tight text-white sm:text-4xl">
          Everything you need,<br>nothing you don't
        </h2>
        <p class="mt-5 text-base leading-7 text-white/40">
          Every amenity has been thoughtfully curated to provide an unparalleled living experience.
        </p>
      </div>

      <!-- Cards grid -->
      <div class="mx-auto mt-16 max-w-5xl grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
        ${cards}
      </div>
    </div>
  </section>`;
}

export function init() {}
