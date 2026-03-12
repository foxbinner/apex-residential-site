# APEX — Urban Living Redefined

A premium luxury real estate landing page for a fictional 82-floor residential tower. Built with **vanilla JavaScript**, **Tailwind CSS v4**, and **Vite**.

![APEX Screenshot](public/screenshot.png)

## ✨ Features

- **Cinematic video background** with gradient overlays and film-grain texture
- **Component-based architecture** — each section is a self-contained ES module (`render()` + `init()`)
- **Scroll-reveal animations** powered by `IntersectionObserver` with staggered entry
- **Animated stat counters** that count up when scrolled into view
- **Infinite marquee** showcasing featured publications
- **Pricing cards** for Studio, Penthouse, and Estate collections
- **Testimonials** grid with star ratings
- **Contact form** with client-side validation and simulated submission
- **Responsive navigation** with mobile hamburger menu and scroll-aware styling
- **Loading screen** with branded animated progress bar
- **Fully responsive** — optimized for mobile, tablet, and desktop
- **Accessible** — semantic HTML, ARIA labels, keyboard-navigable links
- **SEO-ready** — Open Graph, Twitter Card meta tags, and descriptive `<meta>` content

## 🛠 Tech Stack

| Tool                                        | Purpose                         |
| ------------------------------------------- | ------------------------------- |
| [Vite](https://vite.dev/)                   | Dev server & build tooling      |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first CSS framework     |
| Vanilla JS (ES Modules)                     | Zero-framework component system |
| [Google Fonts](https://fonts.google.com/)   | Urbanist + Inter typefaces      |

## 📂 Project Structure

```
apex-residential-site/
├── index.html                  # Entry HTML with loader & video background
├── package.json
├── vite.config.js
├── public/
│   ├── screenshot.png          # Project screenshot
│   └── videos/
│       └── README.md           # Instructions for adding background video
└── src/
    ├── main.js                 # Entry point — imports CSS, boots app, dismisses loader
    ├── app.js                  # Orchestrator — composes & mounts all sections
    ├── style.css               # Tailwind entry + theme variables
    ├── components/
    │   ├── Navbar.js           # Fixed nav with scroll effect & mobile menu
    │   ├── Hero.js             # Hero section with badge, headline, stats panel
    │   ├── Marquee.js          # Infinite scrolling brand marquee
    │   ├── Features.js         # 6-card amenities grid
    │   ├── Stats.js            # Animated stat counters
    │   ├── Pricing.js          # 3-tier pricing cards
    │   ├── Testimonials.js     # Testimonial cards with star ratings
    │   ├── Manifesto.js        # CTA / mission statement section
    │   ├── Contact.js          # Contact info + validated form
    │   └── Footer.js           # Footer with links & social icons
    ├── lib/
    │   └── reveals.js          # IntersectionObserver reveal animation system
    └── styles/
        ├── base.css            # Reset, scrollbar, video bg, grain overlay
        ├── navbar.css          # Navbar scroll state & link underlines
        ├── animations.css      # Keyframes, reveal classes, marquee, stagger
        ├── buttons.css         # btn-primary, btn-outline, btn-ghost, spinner
        └── form.css            # Form inputs, labels, errors, success toast
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 18
- [pnpm](https://pnpm.io/) (recommended) — or npm / yarn

### Install & Run

```bash
# Clone the repository
git clone https://github.com/your-username/apex-residential-site.git
cd apex-residential-site

# Install dependencies
pnpm install

# Start dev server
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
pnpm build
```

Output goes to the `dist/` folder. Preview locally with:

```bash
pnpm preview
```

## 🎬 Adding a Background Video

Drop an aerial/drone video into `public/videos/` and name it `skyline.mp4`. See [public/videos/README.md](public/videos/README.md) for format tips and free video sources.

## 📄 License

[MIT](LICENSE) © LittleFox
