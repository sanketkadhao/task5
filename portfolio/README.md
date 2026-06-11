# Alex Mercer - Advanced Developer Portfolio

A production-ready, futuristic, and high-performance developer portfolio built with semantic **HTML5**, modern **CSS3**, and **Vanilla JavaScript**. This codebase is fully responsive, optimized for loading speed, accessible (WCAG 2.1 AA compliant), and integrated with local state caching.

---

## 🚀 Live Demo & Repository
- **GitHub**: [github.com/alexmercer](https://github.com/alexmercer)
- **LinkedIn**: [linkedin.com/in/alexmercer](https://linkedin.com/in/alexmercer)

---

## 🌟 Key Features

### 1. Futuristic Design & Visual styling
- **Glassmorphism Design**: Frosted glass panels with translucent borders, clean drop shadows, and high-contrast gradients (`backdrop-filter: blur(16px)`).
- **Responsive Layout**: Tailored layouts checking fluid scaling on Mobile Portrait, Tablet, Laptop, Desktop, and Ultra-wide screens.
- **Dark/Light Mode Toggle**: Dynamically switches CSS variable mappings, persisting state across browser sessions.
- **Interactive Particle Background**: High-performance HTML5 canvas particle node simulation reacting to pointer movement, built with a settings checkbox to disable it for low-powered devices.

### 2. Advanced JavaScript Logic (Vanilla, Zero-Libraries)
- **State persistence (`storage.js`)**: Auto-saves form input drafts locally, preventing data loss on unintended page refreshes, and reads/writes theme modes.
- **Scroll Reveal Triggers (`animations.js`)**: Efficient implementation using `IntersectionObserver` to animate page sections, skill gauges, and timeline nodes as they enter the viewport.
- **Dynamic Projects & Blog Grid (`projects.js`)**: Client-side query search and tag filters with animated transitions.
- **Auto-sliding Carousel (`main.js`)**: A testimonial slider with manual overrides, dot pagination, and touch/timer management.

### 3. Performance Optimizations
- **Optimized Assets**: Pure inline SVGs for all technical tags and custom illustrations, minimizing image fetch latency.
- **Event Delegation**: Centralized grid click listeners to limit memory leak vectors and DOM bindings.
- **Debounced Handlers**: Debounces contact inputs and search queries to prevent layout thrashing.
- **Preloader overlay**: An elegant loading sequence to gather page structure before showing the UI.

### 4. SEO & Accessibility
- **WCAG Standards**: Color contrast ratio checks, aria labels on buttons, focus trapping, and keyboard tab navigations inside overlays.
- **SEO Elements**: Semantically correct HTML structure (`<main>`, `<header>`, `<article>`), schema markup, and Open Graph metadata tags.

---

## 📁 Project Directory structure

```
portfolio/
│
├── index.html            # Main markup, Meta SEO, Preloader, Layout frames
│
├── css/
│   ├── style.css         # Styling system, theme colors, layout blocks
│   ├── responsive.css    # Breakpoint media queries (320px - 1600px+)
│   └── animations.css    # Keyframes, hover interactions, scroll reveals
│
├── js/
│   ├── storage.js        # LocalStorage helpers, instant theme applicator
│   ├── projects.js       # Projects/blog configurations, modal events
│   ├── animations.js     # Typewriter, canvas particles, intersection observers
│   └── main.js           # Header drawers, slider logic, error validations
│
└── assets/
    ├── images/           # Beautiful placeholder SVGs for projects & blogs
    └── resume/           # Downloadable resume document placeholder
```

---

## 🛠️ How to Run Locally

Since this is a client-side static application, you do not need heavy databases or complex backend compilers.

### Option 1: Live Server in VS Code (Recommended)
1. Open the project folder in **VS Code**.
2. Install the extension **Live Server** by Ritwick Dey.
3. Click the **Go Live** button in the bottom right corner.
4. Your browser will automatically launch `http://127.0.5.1:5500/portfolio/index.html`.

### Option 2: Run a Simple Python Server
If you have Python installed, you can launch a local server immediately via your terminal:
```bash
# Navigate to the portfolio folder
cd portfolio

# For Python 3.x
python -m http.server 8000
```
Open your browser and navigate to `http://localhost:8000`.

### Option 3: Node.js static server
```bash
# Install static server globally
npm install -g local-web-server

# Run inside directory
ws
```

---

## 📤 Production Deployment Instructions

### Vercel / Netlify (Recommended)
1. Create a repository on **GitHub** and push the `portfolio` files.
2. Log in to [Netlify](https://www.netlify.com/) or [Vercel](https://vercel.com/).
3. Connect your GitHub profile and import the repository.
4. Select `portfolio` as the root directory (leave compile settings empty as this is static).
5. Click **Deploy**. The platform will deploy your web app and allocate an SSL link instantly.

### GitHub Pages
1. Push the contents of the `portfolio` folder to a repository named `yourusername.github.io` on GitHub.
2. Head to **Settings** -> **Pages**.
3. Under Build and Deployment, select deploy from the `main` branch.
4. Save, and your portfolio will be visible at `https://yourusername.github.io` within minutes.
