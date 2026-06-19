import { createContext, useContext, useState } from 'react';

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [searchParams, setSearchParams] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    adults: 2,
    children: 0,
    rooms: 1,
    guests: 2,
  });

  const [filters, setFilters] = useState({
    priceMax: 1000,
    stars: [],
    types: [],
    amenities: [],
    sortBy: 'recommended',
  });

  const updateSearch = (params) => setSearchParams((prev) => ({ ...prev, ...params }));
  const updateFilters = (f) => setFilters((prev) => ({ ...prev, ...f }));

  return (
    <SearchContext.Provider value={{ searchParams, updateSearch, filters, updateFilters }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  return useContext(SearchContext);
}
