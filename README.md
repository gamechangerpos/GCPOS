# GameChanger POS

> **Software that moves your business forward.**  
> Official Website & Digital Platform for GameChanger POS ([GameChangerPOS.online](https://gamechangerpos.online))

GameChanger POS builds practical, high-performance technology engineered around how businesses actually operate — point-of-sale systems, restaurant operations software, business management portals, e-commerce storefronts, and tailored digital solutions.

---

## 🚀 Technology Stack

- **Framework:** [React 18](https://react.dev/)
- **Bundler & Dev Server:** [Vite](https://vitejs.dev/)
- **Routing:** [React Router v6](https://reactrouter.com/) (Multi-page client-side architecture)
- **Styling:** Bespoke luxury design system (CSS variables, warm ivory `#FAFAF8`, charcoal, deep burgundy `#7A2D3A` accent)
- **Icons:** [Lucide Icons](https://lucide.dev/) & optimized inline SVGs

---

## 📁 Project Architecture

```text
GCPOS/
├── public/
│   └── _redirects                      # Client routing rewrites for Netlify/Cloudflare
├── src/
│   ├── components/
│   │   ├── Navbar.jsx                  # Reusable nav with active indicators & mobile drawer
│   │   ├── Footer.jsx                  # Global brand footer
│   │   ├── CustomCursor.jsx            # Dual-ring cursor with smooth lerp physics
│   │   ├── ScrollToTop.jsx             # Route transition scroll restoration
│   │   ├── POSDemo.jsx                 # Interactive POS register & inventory sandbox
│   │   ├── BassuDemo.jsx               # Interactive restaurant KDS with order lifecycle
│   │   ├── UniteDemo.jsx               # Minimalist e-commerce shop with drawer checkout
│   │   └── WebsiteShowcase.jsx         # Architectural web mockups
│   ├── pages/
│   │   ├── Home.jsx                    # Cinematic gateway with interactive depth parallax
│   │   ├── Work.jsx                    # System portfolio with category filters
│   │   ├── ProjectDetail.jsx           # Dedicated case study routes (/projects/:slug)
│   │   ├── Solutions.jsx               # Solution matrix with interactive domain switcher
│   │   ├── About.jsx                   # Engineering philosophy & 5-stage method
│   │   ├── StartProject.jsx            # 10-step guided project discovery wizard
│   │   └── NotFound.jsx                # 404 recovery page
│   ├── data/
│   │   ├── projects.js                 # Central single-source-of-truth project data
│   │   └── solutions.js                # Technical capability specifications
│   ├── services/
│   │   └── projectInquiryService.js    # Database-ready service abstraction layer
│   ├── hooks/
│   │   └── useSEO.js                   # Dynamic document title & Open Graph management
│   ├── styles/
│   │   └── globals.css                 # Master global design system
│   ├── App.jsx                         # Main router configuration
│   └── main.jsx                        # React root entry
├── index.html                          # Root HTML with typography & OG tags
├── vercel.json                         # Vercel SPA routing configuration
└── vite.config.js                      # Vite configuration
```

---

## 🛠️ Local Development

### 1. Install dependencies
```bash
npm install
```

### 2. Start the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
```

---

## 🌐 Routes

- `/` — Cinematic Home Gateway
- `/work` — Project Portfolio & Filterable Gallery
- `/projects/gamechanger-pos` — POS & Business Management Case Study
- `/projects/bassu` — Restaurant Management System Case Study
- `/projects/unite` — E-Commerce Storefront Case Study
- `/solutions` — Solutions Matrix & Interactive Domain Switcher
- `/about` — Editorial Philosophy & Engineering Standards
- `/start-a-project` — 10-Step Guided Project Discovery Wizard

---

## 📄 License

Proprietary © GameChanger POS. All rights reserved.
