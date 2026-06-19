import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import properties from '../data/properties.json';
import { MapPin, ChevronRight, ChevronLeft, Heart } from 'lucide-react';

/* ─────────────────────────────────────────────────────────────
   STATIC DATA
───────────────────────────────────────────────────────────── */

const propertyTypeCards = [
  { label: 'Hotels',     type: 'Hotel',     image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&q=80' },
  { label: 'Apartments', type: 'Apartment', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&q=80' },
  { label: 'Resorts',    type: 'Resort',    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500&q=80' },
  { label: 'Villas',     type: 'Villa',     image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=500&q=80' },
];

const trendingDestinations = [
  { city: 'Kigali',   country: 'Rwanda',   flag: '🇷🇼', image: 'https://images.unsplash.com/photo-1591994843349-f415893b3a6b?w=800&q=80',  properties: 94   },
  { city: 'Nairobi',  country: 'Kenya',    flag: '🇰🇪', image: 'https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=800&q=80',  properties: 263  },
  { city: 'Paris',    country: 'France',   flag: '🇫🇷', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&q=80',  properties: 1840 },
  { city: 'Gisenyi',  country: 'Rwanda',   flag: '🇷🇼', image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=500&q=80',  properties: 42   },
  { city: 'Dubai',    country: 'UAE',      flag: '🇦🇪', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500&q=80',  properties: 980  },
  { city: 'Zanzibar', country: 'Tanzania', flag: '🇹🇿', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80',  properties: 187  },
];

const exploreRegions = [
  { name: 'Kigali',    image: 'https://images.unsplash.com/photo-1591994843349-f415893b3a6b?w=300&q=80' },
  { name: 'Musanze',   image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=300&q=80' },
  { name: 'Serengeti', image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=300&q=80' },
  { name: 'Mombasa',   image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&q=80' },
  { name: 'Cairo',     image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=300&q=80' },
];

const popularTabs = [
  {
    tab: 'Rwanda',
    cols: [
      { heading: 'Kigali',   links: ['Kigali City Center', 'Kicukiro', 'Gasabo', 'Nyarugenge'] },
      { heading: 'Musanze',  links: ['Musanze Town', 'Kinigi', 'Nkotsi', 'Gataraga'] },
      { heading: 'Gisenyi',  links: ['Gisenyi Town', 'Rubavu', 'Nyundo', 'Kanama'] },
      { heading: 'Huye',     links: ['Butare', 'Tumba', 'Ngoma', 'Mbazi'] },
    ],
  },
  {
    tab: 'Kenya',
    cols: [
      { heading: 'Nairobi',  links: ['Westlands', 'Karen', 'Kilimani', 'Lavington'] },
      { heading: 'Mombasa',  links: ['Nyali', 'Diani', 'Shanzu', 'Bamburi'] },
      { heading: 'Kisumu',   links: ['Milimani', 'Kondele', 'Tom Mboya', 'Nyalenda'] },
      { heading: 'Nakuru',   links: ['Nakuru Town', 'Lanet', 'Menengai', 'Njoro'] },
    ],
  },
  {
    tab: 'Tanzania',
    cols: [
      { heading: 'Zanzibar',       links: ['Stone Town', 'Nungwi', 'Kendwa', 'Paje'] },
      { heading: 'Dar es Salaam',  links: ['Masaki', 'Oyster Bay', 'Mikocheni', 'Kariakoo'] },
      { heading: 'Arusha',         links: ['Arusha Town', 'Njiro', 'Sakina', 'Kijenge'] },
      { heading: 'Mwanza',         links: ['Ilemela', 'Nyamagana', 'Capri Point', 'Buswelu'] },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────
   REUSABLE SUB-COMPONENTS
───────────────────────────────────────────────────────────── */

function HScroll({ children }) {
  const ref = useRef(null);
  const scroll = (d) => ref.current?.scrollBy({ left: d * 260, behavior: 'smooth' });
  return (
    <div className="relative group/hs">
      <button onClick={() => scroll(-1)} aria-label="Scroll left"
        className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white rounded-full shadow border border-gray-200 items-center justify-center text-gray-600 hover:shadow-md transition opacity-0 group-hover/hs:opacity-100">
        <ChevronLeft size={16} />
      </button>
      <div ref={ref} className="flex gap-4 overflow-x-auto scrollbar-hide pb-1">
        {children}
      </div>
      <button onClick={() => scroll(1)} aria-label="Scroll right"
        className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white rounded-full shadow border border-gray-200 items-center justify-center text-gray-600 hover:shadow-md transition opacity-0 group-hover/hs:opacity-100">
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

function PropertyCard({ property }) {
  return (
    <Link to={`/property/${property.id}`}
      className="group shrink-0 w-[220px] bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-all duration-200">
      <div className="relative h-[150px] overflow-hidden">
        <img src={property.images[0]} alt={property.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
        <button onClick={(e) => e.preventDefault()} aria-label="Save"
          className="absolute top-2 right-2 w-7 h-7 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors">
          <Heart size={13} className="text-gray-500" />
        </button>
      </div>
      <div className="p-3">
        <p className="font-bold text-[13px] text-gray-900 line-clamp-1 group-hover:text-[#0071c2] transition-colors">{property.name}</p>
        <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
          <MapPin size={10} />{property.location}
        </p>
        <div className="flex items-end justify-between mt-2.5">
          <div className="flex items-center gap-1">
            <span className="bg-[#003580] text-white text-[11px] font-bold px-1.5 py-0.5 rounded">
              {property.rating.toFixed(1)}
            </span>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-gray-400">Starting from</p>
            <p className="font-extrabold text-[15px] text-gray-900">US${property.pricePerNight}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN PAGE COMPONENT
───────────────────────────────────────────────────────────── */

export default function Home() {
  const navigate = useNavigate();
  const [popularTab, setPopularTab] = useState(0);
  const [workTravel, setWorkTravel] = useState(false);

  return (
    <div className="bg-white min-h-screen">

      {/* ══════════════════════════════════════
          HERO — solid #003580, no image
      ══════════════════════════════════════ */}
      <section className="bg-[#003580]">
        <div className="max-w-7xl mx-auto px-4 pt-10 pb-10">
          <h1 className="text-[2rem] sm:text-[2.4rem] font-extrabold text-white leading-tight mb-1">
            Find your next stay
          </h1>
          <p className="text-white/80 text-[15px] mb-6">
            Search deals on hotels, homes, and much more...
          </p>
          <SearchBar />
          {/* "I'm traveling for work" sits directly below search bar */}
          <label className="flex items-center gap-2 mt-3 cursor-pointer w-fit">
            <input
              type="checkbox"
              checked={workTravel}
              onChange={(e) => setWorkTravel(e.target.checked)}
              className="w-4 h-4 accent-[#0071c2] cursor-pointer"
            />
            <span className="text-white/90 text-[13px]">I'm traveling for work</span>
          </label>
        </div>
      </section>

      {/* ══════════════════════════════════════
          MAIN CONTENT — white bg
      ══════════════════════════════════════ */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-10">

        {/* ── Why Booking.com? ── */}
        <section aria-labelledby="why-heading">
          <h2 id="why-heading" className="text-[1.1rem] font-extrabold text-gray-900 mb-4">
            Why Booking.com?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { emoji: '📋', bg: 'bg-orange-50', title: 'Book now, pay at the property', sub: 'FREE cancellation on most rooms' },
              { emoji: '👍', bg: 'bg-blue-50',   title: '300M+ reviews from fellow travelers', sub: 'Get trusted information from guests like you' },
              { emoji: '🌍', bg: 'bg-yellow-50', title: '2+ million properties worldwide', sub: 'Hotels, guest houses, apartments, and more...' },
              { emoji: '🎧', bg: 'bg-teal-50',   title: 'Trusted 24/7 customer service you can rely on', sub: "We're always here to help" },
            ].map((item) => (
              <div key={item.title} className="bg-gray-50 border border-gray-200 rounded-lg p-5 flex gap-3">
                <div className={`w-12 h-12 rounded-lg ${item.bg} flex items-center justify-center text-2xl shrink-0`}>
                  {item.emoji}
                </div>
                <div>
                  <p className="font-bold text-[13px] text-gray-900 leading-snug">{item.title}</p>
                  <p className="text-[12px] text-gray-500 mt-1 leading-snug">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Offers ── */}
        <section id="deals" aria-labelledby="offers-heading">
          <h2 id="offers-heading" className="text-[1.1rem] font-extrabold text-gray-900 mb-0.5">Offers</h2>
          <p className="text-[13px] text-gray-500 mb-4">Promotions, deals, and special offers for you</p>
          <div className="border border-gray-200 rounded-xl overflow-hidden flex flex-col sm:flex-row bg-white hover:shadow-md transition-shadow">
            <div className="flex-1 p-6 flex flex-col justify-between gap-5">
              <div>
                <p className="text-[12px] text-gray-400 mb-1.5">Escape for less with our Getaway Deals</p>
                <h3 className="text-[1.4rem] font-extrabold text-gray-900 mb-2 leading-tight">
                  No catch. Just getaways.
                </h3>
                <p className="text-[13px] text-gray-600">
                  At least 15% off select stays worldwide — just book and go.
                </p>
              </div>
              <Link to="/search"
                className="inline-block bg-[#0071c2] hover:bg-[#005fa3] text-white font-bold text-[13px] px-5 py-2.5 rounded transition-colors w-fit">
                Save with a Getaway Deal
              </Link>
            </div>
            <div className="sm:w-52 md:w-60 shrink-0">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80"
                alt="Beach getaway"
                className="w-full h-44 sm:h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* ── Browse by property type ── */}
        <section aria-labelledby="browse-heading">
          <div className="flex items-center justify-between mb-4">
            <h2 id="browse-heading" className="text-[1.1rem] font-extrabold text-gray-900">
              Browse by property type
            </h2>
            <button aria-label="Next" className="w-8 h-8 border border-gray-300 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-gray-50 transition-colors">
              <ChevronRight size={16} className="text-gray-600" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {propertyTypeCards.map((pt) => (
              <Link key={pt.type} to="/search"
                className="group focus:outline-none focus:ring-2 focus:ring-[#0071c2] rounded-lg">
                <div className="overflow-hidden rounded-lg">
                  <img src={pt.image} alt={pt.label}
                    className="w-full h-36 sm:h-44 object-cover group-hover:opacity-90 transition-opacity"
                    loading="lazy" />
                </div>
                <p className="mt-2 text-[14px] font-semibold text-gray-900 group-hover:text-[#0071c2] transition-colors">
                  {pt.label}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Trending destinations ── */}
        <section aria-labelledby="trending-heading">
          <h2 id="trending-heading" className="text-[1.1rem] font-extrabold text-gray-900 mb-0.5">
            Trending destinations
          </h2>
          <p className="text-[13px] text-gray-500 mb-4">Most popular choices for travelers from Rwanda</p>

          {/* Row 1 — 2 large cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            {trendingDestinations.slice(0, 2).map((d) => (
              <button key={d.city} onClick={() => navigate(`/search?destination=${d.city}`)}
                className="relative rounded-xl overflow-hidden group text-left focus:outline-none focus:ring-2 focus:ring-[#0071c2]"
                aria-label={`Explore ${d.city}`}>
                <img src={d.image} alt={d.city}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-white font-extrabold text-[17px] drop-shadow-md">
                  {d.city} {d.flag}
                </span>
              </button>
            ))}
          </div>

          {/* Row 2 — 4 small cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {trendingDestinations.slice(2).map((d) => (
              <button key={d.city} onClick={() => navigate(`/search?destination=${d.city}`)}
                className="relative rounded-xl overflow-hidden group text-left focus:outline-none focus:ring-2 focus:ring-[#0071c2]"
                aria-label={`Explore ${d.city}`}>
                <img src={d.image} alt={d.city}
                  className="w-full h-28 sm:h-32 object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 text-white font-extrabold text-[13px] drop-shadow">
                  {d.city} {d.flag}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* ── Stay at our top unique properties ── */}
        <section aria-labelledby="unique-heading">
          <div className="flex items-center justify-between mb-1">
            <h2 id="unique-heading" className="text-[1.1rem] font-extrabold text-gray-900">
              Stay at our top unique properties
            </h2>
          </div>
          <p className="text-[13px] text-gray-500 mb-4">
            From properties like these, booked by guests from Rwanda
          </p>
          <HScroll>
            {properties.map((p) => <PropertyCard key={p.id} property={p} />)}
          </HScroll>
        </section>

        {/* ── Explore Rwanda ── */}
        <section aria-labelledby="explore-heading">
          <h2 id="explore-heading" className="text-[1.1rem] font-extrabold text-gray-900 mb-4">
            Explore Rwanda
          </h2>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
            {exploreRegions.map((r) => (
              <Link key={r.name} to={`/search?destination=${r.name}`}
                className="group shrink-0 focus:outline-none">
                <div className="w-[120px] h-[78px] rounded-lg overflow-hidden border border-gray-200 group-hover:shadow-md transition-shadow">
                  <img src={r.image} alt={r.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy" />
                </div>
                <p className="text-[12px] font-semibold text-gray-700 mt-1.5 group-hover:text-[#0071c2] transition-colors">{r.name}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Deals for the weekend ── */}
        <section aria-labelledby="weekend-heading">
          <h2 id="weekend-heading" className="text-[1.1rem] font-extrabold text-gray-900 mb-0.5">
            Deals for the weekend
          </h2>
          <p className="text-[13px] text-gray-500 mb-4">
            Save on stays over {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} –{' '}
            {new Date(Date.now() + 2 * 86400000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </p>
          <HScroll>
            {properties.filter((p) => p.pricePerNight < 150).map((p) => <PropertyCard key={p.id} property={p} />)}
          </HScroll>
        </section>

        {/* ── Homes guests love ── */}
        <section aria-labelledby="loved-heading">
          <div className="flex items-center justify-between mb-0.5">
            <h2 id="loved-heading" className="text-[1.1rem] font-extrabold text-gray-900">
              Homes guests love
            </h2>
            <Link to="/search" className="text-[13px] text-[#0071c2] font-semibold hover:underline flex items-center gap-0.5">
              More homes <ChevronRight size={14} />
            </Link>
          </div>
          <p className="text-[13px] text-gray-500 mb-4">
            From properties like these, booked by guests from Rwanda
          </p>
          <HScroll>
            {properties.filter((p) => p.rating >= 4.5).map((p) => <PropertyCard key={p.id} property={p} />)}
          </HScroll>
        </section>

        {/* ── Travel more, spend less banner ── */}
        <section className="bg-[#ebf3ff] border border-blue-200 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-5"
          aria-label="Genius loyalty program">
          <div>
            <h2 className="text-[1.1rem] font-extrabold text-gray-900 mb-1">Travel more, spend less</h2>
            <p className="text-[13px] text-gray-600 max-w-sm">
              Sign up, and you could get genius loyalty discounts of 10% or more at thousands of properties around the world.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link to="/signup"
              className="bg-[#0071c2] hover:bg-[#005fa3] text-white font-bold text-[13px] px-5 py-2.5 rounded transition-colors whitespace-nowrap">
              Sign in or register
            </Link>
          </div>
        </section>

        {/* ── Popular with travelers from Rwanda ── */}
        <section aria-labelledby="popular-heading">
          <h2 id="popular-heading" className="text-[1.1rem] font-extrabold text-gray-900 mb-4">
            Popular with travelers from Rwanda
          </h2>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 overflow-x-auto scrollbar-hide mb-5" role="tablist">
            {popularTabs.map((t, i) => (
              <button key={t.tab} role="tab" aria-selected={popularTab === i}
                onClick={() => setPopularTab(i)}
                className={`px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap border-b-2 -mb-px transition-colors ${
                  popularTab === i
                    ? 'border-[#0071c2] text-[#0071c2]'
                    : 'border-transparent text-gray-500 hover:text-[#0071c2]'
                }`}>
                {t.tab}
              </button>
            ))}
          </div>

          {/* 4-column link grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {popularTabs[popularTab].cols.map((col) => (
              <div key={col.heading}>
                <p className="text-[13px] font-bold text-gray-900 mb-2">{col.heading}</p>
                <ul className="space-y-1.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link to={`/search?destination=${link}`}
                        className="text-[12px] text-[#0071c2] hover:underline">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
