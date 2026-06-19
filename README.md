# StayAfrica – Hotel Booking Platform Clone

A pixel-accurate, fully responsive hotel booking web app inspired by Booking.com's layout and UX, built with **React 18 + Vite + Tailwind CSS v4 + React Router v7**.

> **Portfolio project** – All images are from [Unsplash](https://unsplash.com). This project is not affiliated with Booking.com.

---

## Live Demo

Deploy to Vercel or Netlify (see Deployment section below).

---

## Features

- **Home page** — Hero with overlapping search card, property-type tabs, trending destinations grid, deals carousel, featured listings
- **Search Results** — Filterable/sortable property list with price slider, star rating, property type, and amenity filters; mobile slide-over drawer
- **Property Details** — Image gallery with lightbox, room types table, sticky booking widget, reviews section with score breakdown
- **Login / Signup** — Form layouts with validation, password strength indicator, social sign-in buttons (UI only)
- **Responsive** — Mobile-first, hamburger nav, single-column → 2-col → multi-column grid
- **Context API** — Shared search state across pages

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Vite 8 | Build tool / dev server |
| React 19 | UI library |
| Tailwind CSS v4 | Styling & responsive design |
| React Router v7 | Multi-page routing, dynamic params |
| Lucide React | Icon library |
| Context API | Shared search/filter state |

---

## Folder Structure

```
src/
├── components/
│   ├── Header.jsx          # Sticky nav with hamburger mobile menu
│   ├── Footer.jsx          # Multi-column link footer
│   ├── SearchBar.jsx       # Full + compact search form
│   ├── PropertyCard.jsx    # Search result card (horizontal)
│   └── StarRating.jsx      # Reusable star display
├── context/
│   └── SearchContext.jsx   # Global search + filter state
├── data/
│   └── properties.json     # 10 mock property listings
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── SearchResults.jsx   # Filtered/sorted results list
│   ├── PropertyDetails.jsx # Full property page + booking widget
│   ├── Login.jsx           # Sign-in form
│   └── Signup.jsx          # Registration form
├── App.jsx                 # Router + providers
├── main.jsx                # Entry point
└── index.css               # Tailwind + custom theme tokens
```

## Routing Map

```
/                   → Home
/search             → SearchResults  (query params: ?destination=&guests=)
/property/:id       → PropertyDetails
/login              → Login
/signup             → Signup
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Setup

```bash
# Clone the repo
git clone https://github.com/your-username/hotel-booking.git
cd hotel-booking

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## Deployment

### Vercel (recommended)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repository
3. Framework preset: **Vite** (auto-detected)
4. Click Deploy — done

### Netlify
1. Push to GitHub
2. Go to [netlify.com](https://app.netlify.com) → Add new site → Import from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy

---

## Color Palette

| Token | Hex | Usage |
|---|---|---|
| Primary | `#003580` | Header, buttons, badges, links |
| Accent | `#febb02` | CTA buttons, star ratings, highlights |
| Background | `#f2f2f2` | Page background |
| White | `#ffffff` | Cards, panels |

---

## Mock Data

`src/data/properties.json` contains 10 sample listings across Africa:
Kigali · Cape Town · Nairobi · Zanzibar · Accra · Marrakech · Lagos · Cairo · Kampala · Dakar

Each listing includes name, location, price, rating, amenities, images (Unsplash), description, and room types.

---

## Credits

- Images: [Unsplash](https://unsplash.com) (free to use)
- Icons: [Lucide React](https://lucide.dev)
- Font: [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
