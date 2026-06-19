import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, BedDouble, Plane, Car, Compass, Globe, HelpCircle } from 'lucide-react';

const navTabs = [
  { to: '/', label: 'Stays', icon: <BedDouble size={16} />, end: true },
  { to: '/search?mode=flights', label: 'Flights', icon: <Plane size={16} /> },
  { to: '/search?mode=cars', label: 'Car rentals', icon: <Car size={16} /> },
  { to: '/search?mode=attract', label: 'Attractions', icon: <Compass size={16} /> },
  { to: '/search?mode=taxis', label: 'Airport taxis', icon: <Car size={16} /> },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="bg-[#003580] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Top row */}
          <div className="flex items-center justify-between h-13">
            {/* Logo */}
            <Link to="/" className="flex items-end gap-0.5">
              <span className="text-white font-extrabold text-2xl leading-none">Booking</span>
              <span className="text-white font-extrabold text-2xl leading-none">.</span>
              <span className="bg-white text-[#003580] font-extrabold text-xs px-1 py-0.5 rounded-sm mb-1">
                com
              </span>
            </Link>

            {/* Desktop buttons */}
            <div className="hidden md:flex items-center gap-1">
              <button className="text-white text-[13px] font-medium px-3 py-2 rounded hover:bg-white/10">
                USD
              </button>
              <button className="px-2 py-2 rounded hover:bg-white/10 text-[18px]">🇺🇸</button>
              <button className="px-2.5 py-2 rounded hover:bg-white/10 text-white">
                <HelpCircle size={17} />
              </button>
              <a href="#" className="text-white text-[13px] font-medium px-3 py-2 rounded hover:bg-white/10">
                List your property
              </a>
              <div className="w-px h-4 bg-white/30 mx-2" />
              <Link
                to="/signup"
                className="px-4 py-1.5 border border-white/80 text-white text-[13px] font-semibold rounded hover:bg-white/10"
              >
                Register
              </Link>
              <Link
                to="/login"
                className="ml-1.5 px-4 py-1.5 bg-white text-[#003580] text-[13px] font-bold rounded hover:bg-blue-50"
              >
                Sign in
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-white rounded hover:bg-white/10"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0 pb-0" aria-label="Main navigation">
            {navTabs.map((tab) => (
              <NavLink
                key={tab.label}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium rounded-full ${
                    isActive ? 'bg-white text-[#003580]' : 'text-white/90 hover:bg-white/15'
                  }`
                }
              >
                {tab.icon}
                {tab.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile nav */}
          <div className="md:hidden flex gap-1.5 overflow-x-auto pb-2">
            {navTabs.map((tab) => (
              <NavLink
                key={tab.label}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full shrink-0 ${
                    isActive ? 'bg-white text-[#003580]' : 'text-white/85 hover:bg-white/15'
                  }`
                }
              >
                {tab.icon}
                {tab.label}
              </NavLink>
            ))}
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="relative ml-auto w-72 bg-white h-full flex flex-col shadow-2xl">
            <div className="bg-[#003580] px-5 py-4 flex items-center justify-between">
              <span className="text-white font-extrabold text-lg flex items-end gap-0.5">
                Booking
                <span className="bg-white text-[#003580] text-[10px] font-extrabold px-1 py-0.5 rounded-sm mb-0.5 ml-0.5">
                  .com
                </span>
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-white p-1.5 rounded-full hover:bg-white/20"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
              {navTabs.map((tab) => (
                <NavLink
                  key={tab.label}
                  to={tab.to}
                  end={tab.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium ${
                      isActive ? 'bg-blue-50 text-[#003580]' : 'text-gray-700 hover:bg-gray-50'
                    }`
                  }
                >
                  <span className="text-[#003580]">{tab.icon}</span>
                  {tab.label}
                </NavLink>
              ))}

              <div className="pt-3 mt-2 border-t border-gray-100 space-y-1">
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                  <Globe size={15} className="text-gray-400" /> English · USD
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                  <HelpCircle size={15} className="text-gray-400" /> Help Center
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                  List your property
                </a>
              </div>
            </nav>

            <div className="p-4 border-t border-gray-100 space-y-2.5">
              <Link
                to="/signup"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-2.5 border-2 border-[#003580] text-[#003580] rounded-lg text-sm font-bold hover:bg-blue-50"
              >
                Register
              </Link>
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-2.5 bg-[#003580] text-white rounded-lg text-sm font-bold hover:bg-[#002a66]"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
