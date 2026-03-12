/**
 * @module reveals — Shared IntersectionObserver-based reveal animations
 *
 * Call `initReveals()` after all component HTML has been injected into the DOM.
 * Handles `.reveal`, `.reveal-left`, and `.stagger-children` containers.
 */

export function initReveals() {
  /* ── Single elements ────────────────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );

  document
    .querySelectorAll(".reveal, .reveal-left, .reveal-scale")
    .forEach((el) => {
      if (!el.closest(".stagger-children")) {
        revealObserver.observe(el);
      }
    });

  /* ── Stagger containers ─────────────────────────── */
  const staggerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const children = entry.target.querySelectorAll(".reveal");
          children.forEach((child, i) => {
            setTimeout(() => child.classList.add("visible"), i * 95);
          });
          staggerObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -30px 0px" },
  );

  document
    .querySelectorAll(".stagger-children")
    .forEach((el) => staggerObserver.observe(el));
}
