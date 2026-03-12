const STATS = [
  { value: "82", label: "Floors of Luxury", suffix: "" },
  { value: "340", label: "Private Residences", suffix: "+" },
  { value: "98", label: "Percent Sold", suffix: "%" },
  { value: "2.4", label: "Billion Investment", suffix: "B" },
];

export function render() {
  const items = STATS.map(
    (s) => `
    <div class="reveal flex flex-col items-center text-center">
      <div class="text-4xl sm:text-5xl font-display font-bold text-white tracking-tight">
        <span class="stat-number" data-value="${s.value}">${s.value}</span>${s.suffix}
      </div>
      <div class="mt-3 text-sm text-white/40 font-medium">${s.label}</div>
    </div>`
  ).join("");

  return `
  <section id="residences" class="relative py-24 sm:py-32">
    <!-- Background glow -->
    <div class="absolute inset-0 -z-10 overflow-hidden">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] rounded-full bg-accent/[0.03] blur-[120px]"></div>
    </div>

    <div class="mx-auto max-w-7xl px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center reveal mb-16">
        <p class="text-sm font-display font-semibold uppercase tracking-[0.2em] text-accent">The Numbers</p>
        <h2 class="mt-3 text-3xl font-display font-bold tracking-tight text-white sm:text-4xl">
          A landmark in every sense
        </h2>
      </div>

      <div class="mx-auto max-w-4xl grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 stagger-children">
        ${items}
      </div>
    </div>
  </section>`;
}

export function init() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.value);
        const isDecimal = String(target).includes(".");
        const duration = 2000;
        const start = performance.now();

        const animate = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll(".stat-number").forEach((el) => observer.observe(el));
}
