# Trip B Varkala website (React + Vite)

Static-ready React application: 4 main pages, 5 experience subpages, plus photo credits.

```bash
npm install      # install dependencies
npm run dev      # start local dev server at http://localhost:4173
npm run build    # build production bundle into ./dist
npm run preview  # preview production bundle at http://localhost:4173
```

## Project structure
- `index.html`: App shell, Google Font (`Inter Tight`), and initial hero pre-paint class
- `public/assets/`: Static images, thumbnails, videos, `robots.txt`, and `sitemap.xml`
- `src/data/`: Site config, WhatsApp links, services, places, photo credits, and page content
- `src/components/`: `Layout`, `Navbar`, `Footer`, `SmartLink`, `Picture`, `Lightbox`, `CustomSelect`, `EnquiryForm`, `EnquiryModal`, `Icon`, `Primitives`
- `src/sections/`: `HeroFull`, `Hero`, `Showcase`, `Circles`, `Welcome`, `Pills`, `WhyCards`, `Gallery`, `Testimonials`, `Intro`, `Expand`, `Stats`, `Portfolio`, `Packages`, `Features`, `Columns`, `Schedule`, `People`, `Faq`, `ContactFormSection`, `LocationSection`, `Cta`
- `src/pages/`: `HomePage`, `AboutPage`, `ContactPage`, `ServicePage`, `CreditsPage`
- `src/hooks/`: `usePageMotion` (GSAP + ScrollTrigger + Lenis), `usePageMeta`, `scrollManager`
- `src/styles/global.css`: Complete stylesheet
