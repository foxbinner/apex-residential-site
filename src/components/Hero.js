export function render() {
  return `
  <section id="hero" class="relative isolate min-h-screen flex items-center overflow-hidden">
    <!-- SVG grid pattern background (premium kit inspired) -->
    <svg class="absolute inset-0 -z-10 h-full w-full stroke-white/[0.04] [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]" aria-hidden="true">
      <defs>
        <pattern id="hero-grid" width="80" height="80" x="50%" y="-1" patternUnits="userSpaceOnUse">
          <path d="M.5 80V.5H80" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" stroke-width="0" fill="url(#hero-grid)" />
    </svg>

    <!-- Gradient blur orbs -->
    <div class="absolute left-[calc(50%-30rem)] top-10 -z-10 transform-gpu blur-3xl" aria-hidden="true">
      <div class="aspect-[1108/632] w-[69rem] bg-gradient-to-r from-accent/20 to-amber-900/10 opacity-30"
        style="clip-path: polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)">
      </div>
    </div>
    <div class="absolute right-0 bottom-0 -z-10 transform-gpu blur-3xl" aria-hidden="true">
      <div class="aspect-[1108/632] w-[50rem] bg-gradient-to-l from-accent/15 to-orange-900/10 opacity-20"
        style="clip-path: polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)">
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-6 lg:px-8 pt-32 pb-24 lg:pt-40 lg:pb-32 w-full">
      <div class="lg:grid lg:grid-cols-12 lg:gap-x-12 items-center">
        <!-- Left content -->
        <div class="lg:col-span-7">
          <!-- Eyebrow badge -->
          <div class="hero-line" style="--i:0">
            <span class="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent ring-1 ring-inset ring-accent/20">
              <span class="relative flex h-1.5 w-1.5">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
              </span>
              Now accepting reservations for 2026
            </span>
          </div>

          <!-- Headline -->
          <h1 class="mt-8 font-display font-bold tracking-tight text-white">
            <span class="hero-line block text-5xl sm:text-6xl lg:text-7xl" style="--i:1">Urban Living</span>
            <span class="hero-line block text-5xl sm:text-6xl lg:text-7xl mt-2" style="--i:2">
              <span class="text-accent">Redefined.</span>
            </span>
          </h1>

          <!-- Description -->
          <p class="hero-line mt-8 max-w-lg text-lg leading-8 text-white/50 font-light" style="--i:3">
            Discover an architectural masterpiece rising above the skyline. 
            82 floors of uncompromising luxury, where every detail has been 
            crafted to exceed expectations.
          </p>

          <!-- CTA buttons -->
          <div class="hero-line mt-10 flex flex-wrap items-center gap-4" style="--i:4">
            <a href="#pricing" class="btn-primary">Explore Residences</a>
            <a href="#amenities" class="btn-outline">
              <svg class="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
              </svg>
              Virtual Tour
            </a>
          </div>
        </div>

        <!-- Right panel - Key stats -->
        <div class="hero-line lg:col-span-5 mt-16 lg:mt-0" style="--i:5">
          <div class="rounded-2xl bg-white/[0.03] ring-1 ring-white/[0.07] p-8 backdrop-blur-sm">
            <div class="flex items-center gap-3 mb-8">
              <div class="h-px flex-1 bg-gradient-to-r from-accent/40 to-transparent"></div>
              <span class="text-xs font-display font-semibold uppercase tracking-[0.2em] text-accent">Key Figures</span>
              <div class="h-px flex-1 bg-gradient-to-l from-accent/40 to-transparent"></div>
            </div>

            <div class="grid grid-cols-2 gap-6">
              <div class="text-center p-4 rounded-xl bg-white/[0.02]">
                <div class="text-3xl font-display font-bold text-white">82</div>
                <div class="mt-1 text-xs text-white/40 uppercase tracking-wider">Floors</div>
              </div>
              <div class="text-center p-4 rounded-xl bg-white/[0.02]">
                <div class="text-3xl font-display font-bold text-white">340</div>
                <div class="mt-1 text-xs text-white/40 uppercase tracking-wider">Residences</div>
              </div>
              <div class="text-center p-4 rounded-xl bg-white/[0.02]">
                <div class="text-3xl font-display font-bold text-white">12+</div>
                <div class="mt-1 text-xs text-white/40 uppercase tracking-wider">Amenities</div>
              </div>
              <div class="text-center p-4 rounded-xl bg-white/[0.02]">
                <div class="text-3xl font-display font-bold text-accent">360\u00B0</div>
                <div class="mt-1 text-xs text-white/40 uppercase tracking-wider">Panoramic Views</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 hero-line" style="--i:6">
      <span class="text-[0.65rem] font-display uppercase tracking-[0.25em] text-white/30">Scroll</span>
      <div class="relative w-px h-12 overflow-hidden bg-white/10 rounded-full">
        <div class="scroll-line-runner"></div>
      </div>
    </div>
  </section>`;
}

export function init() {}
