export function render() {
  return `
  <section id="contact" class="relative py-28 sm:py-36">
    <!-- SVG pattern -->
    <svg class="absolute inset-0 -z-10 h-full w-full stroke-white/[0.03] [mask-image:radial-gradient(100%_100%_at_top_left,white,transparent)]" aria-hidden="true">
      <defs>
        <pattern id="contact-grid" width="80" height="80" x="50%" y="-1" patternUnits="userSpaceOnUse">
          <path d="M.5 80V.5H80" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" stroke-width="0" fill="url(#contact-grid)" />
    </svg>

    <div class="mx-auto max-w-7xl px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center reveal mb-16">
        <p class="text-sm font-display font-semibold uppercase tracking-[0.2em] text-accent">Get in Touch</p>
        <h2 class="mt-3 text-3xl font-display font-bold tracking-tight text-white sm:text-4xl">
          Schedule a private viewing
        </h2>
        <p class="mt-5 text-base leading-7 text-white/40">
          Our team of luxury real estate specialists is ready to guide you through the APEX experience.
        </p>
      </div>

      <div class="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
        <!-- Contact info -->
        <div class="lg:col-span-2 reveal-left space-y-8">
          <div class="flex gap-x-4">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
            </div>
            <div>
              <p class="text-sm font-display font-semibold text-white">Visit Our Gallery</p>
              <p class="mt-1 text-sm text-white/40">1 Apex Tower, Downtown<br>New York, NY 10001</p>
            </div>
          </div>

          <div class="flex gap-x-4">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
              </svg>
            </div>
            <div>
              <p class="text-sm font-display font-semibold text-white">Call Us</p>
              <p class="mt-1 text-sm text-white/40">+1 (212) 555-APEX</p>
            </div>
          </div>

          <div class="flex gap-x-4">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
            </div>
            <div>
              <p class="text-sm font-display font-semibold text-white">Email</p>
              <p class="mt-1 text-sm text-white/40">residences@apex-tower.com</p>
            </div>
          </div>

          <div class="pt-6 border-t border-white/[0.06]">
            <p class="text-xs font-display uppercase tracking-[0.15em] text-white/30 mb-4">Gallery Hours</p>
            <p class="text-sm text-white/40">Mon - Fri: 9:00 AM - 7:00 PM</p>
            <p class="text-sm text-white/40">Sat - Sun: 10:00 AM - 5:00 PM</p>
            <p class="text-sm text-white/40 mt-2">Private viewings by appointment</p>
          </div>
        </div>

        <!-- Form -->
        <div class="lg:col-span-3 reveal">
          <form id="contact-form" class="rounded-2xl bg-white/[0.02] ring-1 ring-white/[0.06] px-8 pt-8 pb-9" novalidate>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label for="first-name" class="form-label">First Name</label>
                <input type="text" id="first-name" name="firstName" class="form-input" placeholder="John" required />
                <p class="form-error" data-for="firstName">Please enter your first name</p>
              </div>
              <div>
                <label for="last-name" class="form-label">Last Name</label>
                <input type="text" id="last-name" name="lastName" class="form-input" placeholder="Doe" required />
                <p class="form-error" data-for="lastName">Please enter your last name</p>
              </div>
            </div>

            <div class="mt-5">
              <label for="email" class="form-label">Email</label>
              <input type="email" id="email" name="email" class="form-input" placeholder="john@example.com" required />
              <p class="form-error" data-for="email">Please enter a valid email address</p>
            </div>

            <div class="mt-5">
              <label for="message" class="form-label">Message</label>
              <textarea id="message" name="message" rows="4" class="form-input" placeholder="Tell us about your ideal home..."></textarea>
            </div>

            <button type="submit" class="btn-primary btn-submit w-full mt-5">
              <span class="btn-text">Request Private Viewing</span>
              <span class="btn-spinner"><span class="spinner-ring"></span></span>
            </button>

            <div id="form-success" class="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 text-center">
              <p class="text-sm font-medium text-emerald-400">Thank you! Our team will contact you within 24 hours.</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>`;
}

export function init() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    // Validate required fields
    form.querySelectorAll("[required]").forEach((input) => {
      const err = form.querySelector(`.form-error[data-for="${input.name}"]`);
      const empty = !input.value.trim();
      const emailBad =
        input.type === "email" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);

      if (empty || emailBad) {
        input.classList.add("error");
        if (err) err.classList.add("show");
        valid = false;
      } else {
        input.classList.remove("error");
        if (err) err.classList.remove("show");
      }
    });

    if (!valid) return;

    // Simulate submission
    const btn = form.querySelector(".btn-submit");
    btn.classList.add("loading");

    setTimeout(() => {
      btn.classList.remove("loading");
      document.getElementById("form-success").classList.add("show");
      form.reset();
      setTimeout(() => {
        document.getElementById("form-success").classList.remove("show");
      }, 5000);
    }, 1500);
  });
}
