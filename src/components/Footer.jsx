import { Link } from 'react-router-dom';

const columns = [
  {
    title: 'Support',
    links: ['Help Center', 'ADA Compliance', 'Cancellation options', 'Safety information', 'Report a concern'],
  },
  {
    title: 'Discover',
    links: ['Genius loyalty programme', 'Seasonal and holiday deals', 'Travel articles', 'Booking.com for Business', 'Traveller Review Awards', 'Car hire', 'Flight finder', 'Restaurant reservations', 'Booking.com for Travel Agents'],
  },
  {
    title: 'Terms and settings',
    links: ['Privacy & cookies', 'Terms & conditions', 'Partner dispute', 'Modern Slavery Statement', 'Human Rights Statement'],
  },
  {
    title: 'Partners',
    links: ['Extranet login', 'Partner help', 'List your property', 'Become an affiliate'],
  },
  {
    title: 'About',
    links: ['About Booking.com', 'How we work', 'Sustainability', 'Press centre', 'Investor relations', 'Careers', 'Corporate contact'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-8" role="contentinfo">
      {/* Link columns */}
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-bold text-[13px] text-gray-900 mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[12px] text-[#0071c2] hover:underline">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-200 pt-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Logo + copyright */}
            <div className="flex items-center gap-3">
              <Link to="/" className="flex items-end gap-0.5 shrink-0">
                <span className="text-[#003580] font-extrabold text-[18px] leading-none">Booking</span>
                <span className="text-[#003580] font-extrabold text-[18px] leading-none">.</span>
                <span className="bg-[#003580] text-white font-extrabold text-[11px] leading-none px-[3px] py-[2px] rounded-sm mb-[1px]">com</span>
              </Link>
              <p className="text-[12px] text-gray-500">
                © {new Date().getFullYear()} Booking.com™. All rights reserved.
              </p>
            </div>

            {/* Partner logos — text-based placeholders */}
            <div className="flex items-center gap-3 flex-wrap">
              {['booking', 'priceline', 'kayak', 'agoda', 'rentalcars', 'opentable'].map((brand) => (
                <span key={brand}
                  className="text-[11px] font-semibold text-gray-400 border border-gray-200 rounded px-2 py-1 capitalize">
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-gray-400 mt-4 leading-relaxed">
            Portfolio project — not affiliated with Booking.com. Images from{' '}
            <a href="https://unsplash.com" className="underline" target="_blank" rel="noopener noreferrer">Unsplash</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
