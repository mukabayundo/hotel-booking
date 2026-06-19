import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CalendarDays, Users, Search } from 'lucide-react';
import { useSearch } from '../context/SearchContext';

export default function SearchBar() {
  const navigate = useNavigate();
  const { searchParams, updateSearch } = useSearch();

  const [draft, setDraft] = useState({
    destination: searchParams.destination || '',
    checkIn: searchParams.checkIn || '',
    checkOut: searchParams.checkOut || '',
    adults: searchParams.adults || 2,
    rooms: searchParams.rooms || 1,
  });

  const guestCount = useMemo(() => draft.adults + (searchParams.children || 0), [draft.adults, searchParams.children]);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSearch({
      destination: draft.destination,
      checkIn: draft.checkIn,
      checkOut: draft.checkOut,
      adults: draft.adults,
      rooms: draft.rooms,
    });

    const query = new URLSearchParams({
      destination: draft.destination,
      adults: String(draft.adults),
      rooms: String(draft.rooms),
    }).toString();

    navigate(`/search?${query}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-lg p-3 md:p-4 flex flex-col md:flex-row gap-3 md:gap-2"
    >
      <div className="flex items-center gap-2 flex-1 border border-gray-200 rounded-lg px-3 py-3">
        <MapPin size={18} className="text-gray-400" />
        <input
          type="text"
          value={draft.destination}
          onChange={(e) => setDraft({ ...draft, destination: e.target.value })}
          placeholder="Where are you going?"
          className="w-full outline-none text-sm"
        />
      </div>

      <div className="flex gap-2 md:w-[420px]">
        <div className="flex items-center gap-2 flex-1 border border-gray-200 rounded-lg px-3 py-3">
          <CalendarDays size={18} className="text-gray-400" />
          <input
            type="date"
            value={draft.checkIn}
            onChange={(e) => setDraft({ ...draft, checkIn: e.target.value })}
            className="w-full outline-none text-sm"
          />
        </div>
        <div className="flex items-center gap-2 flex-1 border border-gray-200 rounded-lg px-3 py-3">
          <CalendarDays size={18} className="text-gray-400" />
          <input
            type="date"
            value={draft.checkOut}
            onChange={(e) => setDraft({ ...draft, checkOut: e.target.value })}
            className="w-full outline-none text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-3 min-w-[180px]">
        <Users size={18} className="text-gray-400" />
        <select
          value={draft.adults}
          onChange={(e) => setDraft({ ...draft, adults: Number(e.target.value) })}
          className="w-full outline-none text-sm bg-transparent"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={n}>{n} adult{n > 1 ? 's' : ''}</option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="bg-[#0071c2] hover:bg-[#005fa3] text-white font-bold px-5 py-3 rounded-lg flex items-center justify-center gap-2"
      >
        <Search size={18} />
        Search
      </button>
    </form>
  );
}
