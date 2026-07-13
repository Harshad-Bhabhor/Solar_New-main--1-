# ☀️ Solis Energy Solutions Gujarat — Web Application

Solis Energy Solutions Gujarat is a premium, fully responsive Single Page Application (SPA) designed for **Solis Energy**, a certified GEDA-empanelled and MNRE-approved rooftop solar installation provider operating in Gujarat.

The web application features state-of-the-art visual styling, HSL dark-mode configuration, micro-animations, custom glassmorphism design tokens, SEO meta-optimization, and an interactive Government Solar Subsidy Calculator.

---

## 🚀 Key Features

* **Interactive Government Solar Subsidy Calculator:** Automatically calculates recommended solar array size (kW), gross setup costs, direct DBT subsidies, net investments, annual electricity bill savings, payback period (in years), and annual $CO_2$ offsets.
* **GEDA/MNRE Subsidy Slab Tracking:** Sourced from GEDA and PM Surya Ghar Muft Yojana guidelines for direct bank account deposits (₹30k/kW for 1kW, ₹60k for 2kW, capped at ₹78k for 3kW+).
* **Comprehensive Service Profiles:** Detailed feature & benefits cards for Residential, Commercial, Industrial, Agricultural Solar Pumps, Lithium Hybrid Storage, and Annual Maintenance Contracts (AMC).
* **Case Studies & Project Portfolio:** Interactive filtering category tabs showing actual installations in Ahmedabad, Vadodara, Surat, Rajkot, Nadiad, and Anand. Displays before-and-after savings.
* **Educational Knowledge Hub:** SEO-optimized articles addressing net-metering, solar cost calculation, and step-by-step registry instructions.
* **Automated Survey Booking Form:** Contact form with lead validation (including 10-digit mobile check), pre-fill state router integrations, and local storage state persistence.
* **Dual Theme Toggle:** Dark Mode & Light Mode support with smooth transitions, custom dark palette slate tokens, and automatic device preference detection.
* **Floating Quick CTAs:** Easy touch-access WhatsApp Consultation, Call-Expert quick links, and a smart scroll-to-top widget.

---

## 🛠️ Tech Stack & Key Packages

The application is built on top of a modern frontend stack:

### Core Frameworks
* **React 19.2.6:** Main UI library.
* **Vite 8.0.12:** Lightning-fast bundler and hot module reloading (HMR) development server.
* **Tailwind CSS 3.4.1:** Styling framework, extended with custom animations, fonts (`Outfit` and `Inter`), and tailored semantic colors.

### Additional Libraries
* **React Router DOM 7.17.0:** Handles seamless client-side single-page routing without page reloads.
* **Framer Motion 12.40.0:** Drives premium animations (accordion smooth expansion, page transitions, list items, sliding carousels, fade-ins).
* **Lucide React 1.17.0:** Premium, crisp vector SVG icons used across statistics, cards, grids, and navbar menus.
* **Canvas Confetti 1.9.4:** Delivers delightful celebrations when users click and interact with the residential solar calculator.

---

## 📂 Folder Structure

The project directory is structured as follows:

```text
Solar-main/
├── dist/                    # Compiled production build directory
├── node_modules/            # Installed project dependencies
├── public/                  # Static assets directly served from root
│   ├── assets/
│   │   └── images/
│   │       └── hero.png     # Banner background image for the Hero section
│   ├── favicon.svg          # ☀️ Solar emoji favicon
│   └── icons.svg            # Custom vector logos & icons
├── src/                     # React application source code
│   ├── assets/              # Inline React asset SVGs
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/          # Reusable shared UI layout components
│   │   ├── FloatingActions.jsx  # Floating quick CTAs (WhatsApp, Call, Scroll-to-Top)
│   │   ├── Footer.jsx           # Global footer with links, offices, and copyright
│   │   └── Navbar.jsx           # Header Navigation with theme toggle and mobile menu
│   ├── config/              # Central config and static data constants
│   │   └── subsidyData.js       # Slabs, rules, benefits, and calculator parameters
│   ├── pages/               # Page components rendered via react-router-dom
│   │   ├── About.jsx            # Company narrative, milestones timeline, certifications, team
│   │   ├── Blog.jsx             # Grid of solar guide articles & newsletter subscribe form
│   │   ├── Contact.jsx          # Lead contact form, Google maps iframe, and branch office addresses
│   │   ├── Home.jsx             # Main landing page containing hero section, calculator, and FAQs
│   │   ├── Portfolio.jsx        # Project gallery with categorization tabs and metrics
│   │   └── Services.jsx         # Detailed grids for the 6 primary solar categories
│   ├── App.css              # Custom application global helper overrides
│   ├── App.jsx              # App layout shell defining routing paths & structure
│   ├── index.css            # Tailwind directives, custom glassmorphism components
│   └── main.jsx             # React DOM root entry point mounting <App />
├── .gitignore               # Excludes vendor modules and build outputs from git tracking
├── eslint.config.js         # ESLint strict rules config for code quality
├── index.html               # Main index template (SEO meta, fonts, JSON-LD Schema)
├── package-lock.json        # Pinned lockfile for dependencies
├── package.json             # Build scripts, project details, and dependencies configurations
├── postcss.config.js        # PostCSS configuration for Tailwind compiler
├── tailwind.config.js       # Tailwind theme customization (fonts, colors, spin-slow anims)
└── vite.config.js           # Configuration settings for Vite bundler
```

---

## 📖 File Purpose Directory

| File/Folder | Purpose |
| :--- | :--- |
| **`index.html`** | The main entry point HTML template. It is optimized for SEO, fetches Google Fonts (`Outfit` and `Inter`), and embeds a Local Business JSON-LD schema markup for search engines. |
| **`package.json`** | Defines operational scripts (development, building, previewing, and linting) alongside runtime and developer dependencies. |
| **`tailwind.config.js`** | Configures custom theme properties. Sets custom primary (amber) and secondary (emerald) colors, defines Outfit (heading) and Inter (body) fonts, enables class-based dark mode, and adds custom spin animations. |
| **`src/main.jsx`** | The JavaScript entry point that mounts the primary React system to the `<div id="root">` element inside `index.html`. |
| **`src/App.jsx`** | Defines the main component tree structure. Wrap components inside `BrowserRouter` and routes paths (`/`, `/services`, `/portfolio`, `/about`, `/blog`, `/contact`) to page components. Renders the persistent `<Navbar />`, `<FloatingActions />`, and `<Footer />` layouts. |
| **`src/index.css`** | Imports Tailwind base, components, and utilities layers. Sets up global CSS variables, smooth scrolling, and custom utilities such as `.glass-card` and `.glass-nav` (for transparent backdrop-blur panels). |
| **`src/config/subsidyData.js`** | Contains static GEDA dataset values. Acts as the Single Source of Truth (SSOT) for GEDA subsidy pricing slabs, required document checklists, and calculator values (GEDA cost estimates, DISCOM tariffs, and carbon offset rates). |
| **`src/pages/Home.jsx`** | Implements the interactive landing page. Features a hero banner, a GEDA calculator driven by React state hooks, quick statistics, government slab cards, a slide testimonial carousel, and FAQ accordion sections. |
| **`src/pages/Services.jsx`** | Displays a structured list of service profiles (Residential, Commercial, Industrial, Agricultural, Battery Storage, and Maintenance AMC) including tech specs and key benefits. |
| **`src/pages/Portfolio.jsx`** | Implements an interactive project portfolio filterable by system categories. Shows metrics (system size, annual savings, panel types) alongside direct before/after statements. |
| **`src/pages/About.jsx`** | Focuses on corporate profile, GEDA / MNRE credentials, organizational story, historical growth timeline, and profiles of key engineers/founders. |
| **`src/pages/Blog.jsx`** | Renders an educational grid of articles with search keywords, along with an interactive email newsletter signup form. |
| **`src/pages/Contact.jsx`** | Manages inquiries and surveys. Captures inputs (name, 10-digit mobile, property, city, electric bill), runs error validation, records leads in localStorage, and mounts a responsive Google Maps location iframe. |
| **`src/components/Navbar.jsx`** | Implements sticky header navigation. Incorporates scroll-triggered glass effects, hamburger responsive mobile menu, path-matching active links, and theme toggle syncing with `document.documentElement.classList` and `localStorage`. |
| **`src/components/FloatingActions.jsx`** | Provides floating click buttons including WhatsApp Chat redirection (with a pre-written text template), a quick Dial Expert callback, and scroll-to-top behavior. |
| **`src/components/Footer.jsx`** | Renders detailed sitemap directories, contact information (HQ Ahmedabad, Vadodara Branch), credentials, and social platform buttons. |

---

## ⚙️ Setup & Installation

Follow these steps to set up and run the project locally on your machine:

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18.x or above is recommended).

### 2. Download and Extract
Clone this repository or extract the ZIP file, then navigate into the root directory:
```bash
cd Solar-main
```

### 3. Install Dependencies
Run the following command to download and install all packages listed in `package.json`:
```bash
npm install
```

### 4. Run the Development Server
Start the local server with hot reloading enabled for real-time development:
```bash
npm run dev
```
Once the dev server starts, click on the URL displayed in the terminal (usually `http://localhost:5173/`) to view the application in your web browser.

### 5. Build for Production
To bundle the application in optimized static assets for deployment:
```bash
npm run build
```
This compiles the code and saves output assets in the `dist/` directory.

### 6. Preview Production Build Locally
Verify the generated production build before deploying:
```bash
npm run preview
```

### 7. Run Code Quality Checks
To audit code with ESLint rules:
```bash
npm run lint
```

---

## 📈 Calculator & Subsidy Logic

The application relies on `src/config/subsidyData.js` to calculate estimated solar requirements for the Gujarat solar market. 

### Calculation Formulas:

1. **Recommended System Size ($kW$)**
   * *Residential:* Calculated using the formula: $kW = \text{Round}\left(\frac{\text{Monthly Bill}}{1500}\right)$ (Capped between $1kW$ and $10kW$).
   * *Commercial:* Calculated using the formula: $kW = \text{Round}\left(\frac{\text{Monthly Bill}}{2200}\right)$ (Capped between $5kW$ and $100kW$).

2. **Subsidy Slabs (PM Surya Ghar Muft Yojana):**
   * $1kW$: ₹30,000 subsidy
   * $2kW$: ₹60,000 subsidy
   * $3kW$ and above: ₹78,000 flat cap subsidy
   * *Commercial/Industrial:* No cash subsidy available (eligible for 40% accelerated depreciation tax benefits).

3. **Annual Savings (₹):**
   * Calculated by multiplying the system capacity by average unit yields per month ($120 \text{ units}/kW/\text{month}$), the active tariff rate (₹7.25/unit for residential, ₹9.25/unit for commercial), and 12 months.

4. **Payback Period:**
   * $\text{Payback (Years)} = \frac{\text{Gross Setup Cost} - \text{Subsidy}}{\text{Annual Savings}}$

5. **Carbon Offset ($CO_2$):**
   * Offset calculated as $1.25 \text{ metric tons of } CO_2 \text{ offset per year per } kW$ of solar panels installed.

