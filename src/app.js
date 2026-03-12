/**
 * @module app - Orchestrator
 *
 * Imports every section component, composes the full page HTML,
 * injects into `#app`, and boots all interactive init() hooks.
 */

import * as Navbar from "./components/Navbar.js";
import * as Hero from "./components/Hero.js";
import * as Marquee from "./components/Marquee.js";
import * as Features from "./components/Features.js";
import * as Stats from "./components/Stats.js";
import * as Pricing from "./components/Pricing.js";
import * as Testimonials from "./components/Testimonials.js";
import * as Manifesto from "./components/Manifesto.js";
import * as Contact from "./components/Contact.js";
import * as Footer from "./components/Footer.js";
import { initReveals } from "./lib/reveals.js";

/** Ordered list of every page section */
const sections = [
  Navbar,
  Hero,
  Marquee,
  Features,
  Stats,
  Pricing,
  Testimonials,
  Manifesto,
  Contact,
  Footer,
];

export function mount(rootSelector = "#app") {
  const root = document.querySelector(rootSelector);
  if (!root) {
    console.error(`[app] root element "${rootSelector}" not found`);
    return;
  }

  // 1. Render all sections
  root.innerHTML = sections.map((s) => s.render()).join("\n");

  // 2. Boot interactive hooks
  sections.forEach((s) => {
    if (typeof s.init === "function") s.init();
  });

  // 3. Reveal animations (needs DOM to be populated)
  initReveals();
}
