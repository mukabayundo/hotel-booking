import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import { useSearch } from '../context/SearchContext';
import properties from '../data/properties.json';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const { filters } = useSearch();

  const query = searchParams.get('destination') || '';
  const guests = Number(searchParams.get('guests') || 2);

  const filtered = useMemo(() => {
    return properties.filter((property) => {
      const matchesQuery =
        !query ||
        property.name.toLowerCase().includes(query.toLowerCase()) ||
        property.location.toLowerCase().includes(query.toLowerCase());

      const matchesGuests = property.roomTypes.some((room) => room.capacity >= guests);
      const matchesPrice = property.pricePerNight <= filters.priceMax;
      const matchesStars =
        filters.stars.length === 0 || filters.stars.includes(property.stars);
      const matchesTypes =
        filters.types.length === 0 || filters.types.includes(property.type);

      return matchesQuery && matchesGuests && matchesPrice && matchesStars && matchesTypes;
    });
  }, [filters, guests, query]);

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-4">
          <p className="text-sm text-gray-500">Showing {filtered.length} stays</p>
          <h1 className="text-2xl font-bold text-gray-900">Properties in {query || 'your selected area'}</h1>
        </div>

        <div className="space-y-4">
          {filtered.map((property) => (
            <Link
              key={property.id}
              to={`/property/${property.id}`}
              className="flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition"
            >
              <img
                src={property.images[0]}
                alt={property.name}
                className="w-full md:w-72 h-56 md:h-auto object-cover"
              />
              <div className="flex-1 p-4 md:p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-[#0071c2] font-semibold uppercase">{property.type}</p>
                      <h2 className="text-xl font-bold text-gray-900">{property.name}</h2>
                    </div>
                    <span className="bg-[#003580] text-white text-sm font-bold px-2 py-1 rounded">{property.rating.toFixed(1)}</span>
                  </div>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                    <MapPin size={14} /> {property.location}
                  </p>
                </div>
                <div className="flex items-end justify-between mt-4">
                  <div className="flex items-center gap-1 text-[#febb02]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} className={i < property.stars ? 'fill-current' : 'text-gray-300'} />
                    ))}
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Starting from</p>
                    <p className="text-2xl font-extrabold text-gray-900">US${property.pricePerNight}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}

          {filtered.length === 0 && (
            <div className="bg-white rounded-2xl p-10 text-center">
              <p className="text-lg font-semibold text-gray-800">No properties match your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
