export function render() {
  return `
  <section class="relative isolate overflow-hidden py-28 sm:py-36">
    <!-- Gradient orb behind CTA -->
    <svg viewBox="0 0 1024 1024" class="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]" aria-hidden="true">
      <circle cx="512" cy="512" r="512" fill="url(#cta-gradient)" fill-opacity="0.15" />
      <defs>
        <radialGradient id="cta-gradient">
          <stop stop-color="#c9a87c" />
          <stop offset="1" stop-color="#8b6914" />
        </radialGradient>
      </defs>
    </svg>

    <div class="mx-auto max-w-3xl px-6 lg:px-8 text-center">
      <div class="reveal">
        <p class="text-sm font-display font-semibold uppercase tracking-[0.2em] text-accent mb-6">The APEX Promise</p>
        <h2 class="text-3xl font-display font-bold tracking-tight text-white sm:text-5xl leading-tight">
          Where vision meets<br>
          <span class="text-accent">extraordinary living.</span>
        </h2>
        <p class="mx-auto mt-8 max-w-xl text-lg leading-8 text-white/45">
          Every decision, every material, every view has been curated to create
          not just a home, but a legacy. This is architecture with soul.
        </p>
        <div class="mt-10 flex items-center justify-center gap-x-6">
          <a href="#contact" class="btn-primary">Begin Your Journey</a>
          <a href="#pricing" class="btn-ghost">
            View Residences
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>`;
}

export function init() {}
