const STAR_SVG = `<svg class="h-4 w-4 text-accent" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
  <path fill-rule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clip-rule="evenodd" />
</svg>`;

const TESTIMONIALS = [
  {
    quote:
      "APEX isn\u2019t just a residence \u2014 it\u2019s a statement. The attention to detail in every corner, from the lobby to the rooftop terrace, is unlike anything I\u2019ve experienced in luxury living.",
    name: "Victoria Chen",
    title: "Art Collector & Philanthropist",
    avatar: "VC",
    stars: 5,
    residence: "Penthouse Collection",
  },
  {
    quote:
      "After viewing over 40 luxury properties worldwide, APEX stood alone. The panoramic views, the bespoke finishes, the concierge service \u2014 it redefines what urban luxury means.",
    name: "Alexander Rothschild",
    title: "CEO, Rothschild Ventures",
    avatar: "AR",
    stars: 5,
    residence: "Estate Collection",
  },
  {
    quote:
      "The concierge team anticipated every need before I even knew I had one. Living at APEX has genuinely elevated the quality of my day-to-day life.",
    name: "Sofia Martinez",
    title: "Principal, SM Architecture",
    avatar: "SM",
    stars: 5,
    residence: "Studio Collection",
  },
];

export function render() {
  const cards = TESTIMONIALS.map(
    (t, i) => `
    <div class="reveal group rounded-2xl bg-white/[0.02] ring-1 ring-inset ring-white/[0.06]
                hover:bg-white/[0.04] hover:ring-white/[0.1] transition-all duration-500 p-8 flex flex-col"
         style="--child-index:${i}">
      <!-- Stars -->
      <div class="flex gap-x-1 mb-6">
        ${Array(t.stars).fill(STAR_SVG).join("")}
      </div>

      <!-- Quote -->
      <blockquote class="flex-1 text-base leading-7 text-white/70 font-light">
        <p>&ldquo;${t.quote}&rdquo;</p>
      </blockquote>

      <!-- Divider -->
      <div class="mt-6 mb-6 h-px bg-gradient-to-r from-accent/20 via-white/[0.06] to-transparent"></div>

      <!-- Author -->
      <figcaption>
        <div class="flex items-center gap-x-4">
          <div class="h-11 w-11 shrink-0 rounded-xl bg-accent/10 ring-1 ring-accent/20 flex items-center justify-center
                      group-hover:bg-accent/15 transition-colors duration-300">
            <span class="text-xs font-display font-bold text-accent">${t.avatar}</span>
          </div>
          <div class="min-w-0">
            <div class="font-display font-semibold text-white text-sm">${t.name}</div>
            <div class="text-xs text-white/35">${t.title}</div>
          </div>
        </div>
        <span class="mt-3 inline-flex items-center rounded-full bg-white/[0.04] px-3 py-1 text-[0.65rem] font-display font-medium text-white/30 ring-1 ring-inset ring-white/[0.06]">
          ${t.residence}
        </span>
      </figcaption>
    </div>`,
  ).join("");

  return `
  <section id="testimonials" class="relative py-28 sm:py-36">
    <!-- Background glow -->
    <div class="absolute inset-0 -z-10 overflow-hidden">
      <div class="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-accent/[0.02] blur-[100px]"></div>
    </div>

    <div class="mx-auto max-w-7xl px-6 lg:px-8">
      <!-- Section header -->
      <div class="mx-auto max-w-2xl text-center reveal mb-16">
        <p class="text-sm font-display font-semibold uppercase tracking-[0.2em] text-accent">Testimonials</p>
        <h2 class="mt-3 text-3xl font-display font-bold tracking-tight text-white sm:text-4xl">
          Trusted by the world\u2019s elite
        </h2>
        <p class="mt-5 text-base leading-7 text-white/40">
          Hear from residents who chose to make APEX their home.
        </p>
      </div>

      <!-- 3-column glass card grid -->
      <div class="mx-auto max-w-5xl grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 stagger-children">
        ${cards}
      </div>
    </div>
  </section>`;
}

export function init() {}
