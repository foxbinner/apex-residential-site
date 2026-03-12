/**
 * Entry point  imports global styles and boots the component tree.
 */
import "./style.css";
import { mount } from "./app.js";

mount("#app");

// Dismiss the loading screen once the app has rendered
const loader = document.getElementById("apex-loader");
if (loader) {
  // One rAF ensures the DOM paint is flushed before we fade out
  requestAnimationFrame(() => {
    loader.classList.add("hidden");
    loader.addEventListener("transitionend", () => loader.remove(), {
      once: true,
    });
  });
}
