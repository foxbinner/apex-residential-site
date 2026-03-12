const LINKS = [
  { label: "Residences", href: "#residences" },
  { label: "Amenities", href: "#amenities" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function render() {
  return `
  <header id="main-nav"
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
    <nav class="mx-auto max-w-7xl px-6 lg:px-8">
      <div class="flex h-20 items-center justify-between">
        <!-- Logo -->
        <a href="#" class="flex items-center gap-3 group">
          <div class="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center
                      group-hover:bg-accent/20 transition-colors duration-300">
            <span class="font-display font-bold text-accent text-sm">A</span>
          </div>
          <span class="font-display font-bold text-lg tracking-[0.08em] text-white">
            APEX
          </span>
        </a>

        <!-- Desktop links -->
        <div class="hidden lg:flex items-center gap-10">
          ${LINKS.map(
            (l) => `<a href="${l.href}" class="nav-link">${l.label}</a>`
          ).join("")}
        </div>

        <!-- CTA + Mobile toggle -->
        <div class="flex items-center gap-5">
          <a href="#contact"
            class="hidden sm:inline-flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-[0.12em]
                   px-5 py-2.5 rounded-lg bg-accent/10 text-accent border border-accent/20
                   hover:bg-accent/20 hover:border-accent/30 transition-all duration-300">
            Book a Tour
          </a>

          <button id="nav-toggle" class="lg:hidden relative w-8 h-8 flex items-center justify-center" aria-label="Toggle menu">
            <div class="space-y-1.5" id="hamburger">
              <span class="block w-5 h-px bg-white/70 transition-all duration-300 origin-center"></span>
              <span class="block w-3.5 h-px bg-white/50 transition-all duration-300"></span>
            </div>
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile menu -->
    <div id="mobile-menu" class="lg:hidden overflow-hidden max-h-0 transition-all duration-500 ease-in-out">
      <div class="px-6 pb-6 pt-2 space-y-1 border-t border-white/5">
        ${LINKS.map(
          (l) =>
            `<a href="${l.href}" class="block py-3 text-sm font-medium text-white/60 hover:text-white transition-colors">${l.label}</a>`
        ).join("")}
        <a href="#contact" class="block mt-4 btn-primary text-center">Book a Tour</a>
      </div>
    </div>
  </header>`;
}

export function init() {
  const nav = document.getElementById("main-nav");
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("mobile-menu");
  const hamburger = document.getElementById("hamburger");
  if (!nav) return;

  let open = false;

  // Scroll effect
  const onScroll = () => {
    nav.classList.toggle("nav-scrolled", window.scrollY > 60);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile toggle
  if (toggle) {
    toggle.addEventListener("click", () => {
      open = !open;
      menu.style.maxHeight = open ? menu.scrollHeight + "px" : "0";
      const bars = hamburger.querySelectorAll("span");
      bars[0].classList.toggle("translate-y-[4px]", open);
      bars[0].classList.toggle("rotate-45", open);
      bars[1].classList.toggle("-translate-y-[2px]", open);
      bars[1].classList.toggle("-rotate-45", open);
      bars[1].classList.toggle("w-5", open);
    });
  }

  // Smooth scroll & close mobile menu
  document.querySelectorAll('#main-nav a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        if (open) toggle.click();
      }
    });
  });
}
