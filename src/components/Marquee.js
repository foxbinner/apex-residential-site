const BRANDS = [
  "Architectural Digest",
  "Dezeen",
  "Wallpaper*",
  "Surface",
  "Robb Report",
  "Luxury Living",
];

export function render() {
  const logos = BRANDS.map(
    (b) =>
      `<div class="flex items-center gap-3 px-10 shrink-0">
        <span class="text-sm font-display font-medium tracking-[0.15em] uppercase text-white/25 whitespace-nowrap">${b}</span>
      </div>`
  ).join("");

  return `
  <section class="relative py-16 border-y border-white/[0.04]">
    <div class="mx-auto max-w-7xl px-6 lg:px-8">
      <p class="text-center text-xs font-display font-semibold uppercase tracking-[0.25em] text-white/30 mb-10">
        As featured in
      </p>
    </div>
    <div class="marquee-wrap">
      <div class="marquee-track">
        ${logos}${logos}
      </div>
    </div>
  </section>`;
}

export function init() {}
