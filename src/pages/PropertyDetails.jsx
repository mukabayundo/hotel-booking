import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin, Star, Wifi, Waves, Dumbbell, Coffee, Car,
  ChevronLeft, ChevronRight, X, Users, Calendar,
  Shield, Award, Heart, Check, Share2,
} from 'lucide-react';
import properties from '../data/properties.json';
import { useSearch } from '../context/SearchContext';

const amenityIcons = {
  'Free WiFi': <Wifi size={16} />,
  Pool: <Waves size={16} />,
  Gym: <Dumbbell size={16} />,
  'Breakfast included': <Coffee size={16} />,
  Parking: <Car size={16} />,
  Spa: '🧖', 'Airport shuttle': '🚌', Restaurant: '🍽️',
  Bar: '🍸', 'Ocean view': '🌊', Kitchen: '🍳', AC: '❄️',
  Laundry: '👕', 'Private beach': '🏖️', 'All inclusive': '✅',
  Snorkeling: '🤿', Rooftop: '🏙️', 'Business center': '💼',
  'Cultural tours': '🗺️', Hammam: '♨️', 'Pyramid view': '🏛️',
  Tours: '🎫', 'Lake view': '🌊', 'Safari tours': '🦁',
  Garden: '🌿', 'Beach access': '🏖️', 'Rooftop terrace': '🌆',
  'Rooftop pool': '🏊', 'Mountain view': '⛰️', Concierge: '🛎️',
};

const reviews = [
  {
    id: 1, author: 'Sarah M.', country: '🇬🇧 UK', rating: 5, date: 'May 2025',
    comment: 'Absolutely spectacular stay! The views were breathtaking, the staff were incredibly attentive, and the food was outstanding. Would highly recommend to anyone visiting.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&q=80',
  },
  {
    id: 2, author: 'David K.', country: '🇺🇸 USA', rating: 4, date: 'April 2025',
    comment: 'Wonderful experience overall. The room was spacious and beautifully decorated. Check-in was seamless and the concierge was helpful with local recommendations.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&q=80',
  },
  {
    id: 3, author: 'Amara N.', country: '🇳🇬 Nigeria', rating: 5, date: 'March 2025',
    comment: 'Perfect getaway! The property exceeded all my expectations. Impeccable cleanliness, amazing amenities, and the location could not be better.',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=60&q=80',
  },
  {
    id: 4, author: 'Thomas B.', country: '🇫🇷 France', rating: 4, date: 'February 2025',
    comment: 'Great property with excellent service. The breakfast was superb with a wide variety of fresh options. The pool area is lovely in the evenings.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&q=80',
  },
];

function ratingLabel(r) {
  if (r >= 4.8) return 'Exceptional';
  if (r >= 4.6) return 'Superb';
  if (r >= 4.3) return 'Fabulous';
  return 'Very Good';
}

function Lightbox({ images, index, onClose, onPrev, onNext }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
    >
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        className="absolute top-4 right-4 text-white bg-white/10 p-2.5 rounded-full hover:bg-white/25 transition-colors"
        aria-label="Close gallery"
      >
        <X size={20} />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 text-white bg-white/10 p-3 rounded-full hover:bg-white/25 transition-colors"
        aria-label="Previous image"
      >
        <ChevronLeft size={24} />
      </button>
      <img
        src={images[index]}
        alt={`Gallery image ${index + 1}`}
        className="max-h-[85vh] max-w-[88vw] object-contain rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 text-white bg-white/10 p-3 rounded-full hover:bg-white/25 transition-colors"
        aria-label="Next image"
      >
        <ChevronRight size={24} />
      </button>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); }}
            className={`w-2 h-2 rounded-full transition-all ${i === index ? 'bg-white w-5' : 'bg-white/40'}`}
            aria-label={`Go to image ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function PropertyDetails() {
  const { id } = useParams();
  const { searchParams } = useSearch();
  const property = properties.find((p) => p.id === id);

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [nights, setNights] = useState(2);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingMsg, setBookingMsg] = useState('');
  const [wishlist, setWishlist] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-100">
        <p className="text-6xl">😕</p>
        <h2 className="text-2xl font-extrabold text-gray-800">Property not found</h2>
        <p className="text-gray-500 text-sm">This listing may have been removed or the URL is incorrect.</p>
        <Link
          to="/search"
          className="mt-2 bg-[#003580] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#002a66] transition-colors"
        >
          ← Back to search
        </Link>
      </div>
    );
  }

  const { name, location, pricePerNight, rating, reviewCount, stars, images, description, amenities, roomTypes, type } = property;
  const activePrice = selectedRoom?.price ?? pricePerNight;
  const subtotal = activePrice * nights;
  const taxes = Math.round(subtotal * 0.14);

  const handleReserve = (room) => {
    setSelectedRoom(room);
    setBookingMsg(`✅ "${room.name}" reserved for ${nights} nights!`);
    setTimeout(() => setBookingMsg(''), 4000);
    document.getElementById('booking-widget')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const lightboxPrev = () => setLightboxIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const lightboxNext = () => setLightboxIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Breadcrumb */}
      <nav className="bg-white border-b border-gray-200" aria-label="Breadcrumb">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-2 text-sm text-gray-500 overflow-x-auto scrollbar-hide">
          <Link to="/" className="hover:text-[#003580] transition-colors whitespace-nowrap">Home</Link>
          <span>/</span>
          <Link to="/search" className="hover:text-[#003580] transition-colors whitespace-nowrap">Properties</Link>
          <span>/</span>
          <span className="text-gray-800 font-semibold truncate">{name}</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Title row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="bg-[#003580] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">{type}</span>
              <div className="flex items-center gap-0.5" aria-label={`${stars} star rating`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} className={i < stars ? 'fill-[#febb02] text-[#febb02]' : 'fill-gray-200 text-gray-200'} />
                ))}
              </div>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">{name}</h1>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-600 flex-wrap">
              <MapPin size={14} className="text-[#003580] shrink-0" />
              <span>{location}</span>
              <a href="#map" className="text-[#003580] font-semibold hover:underline">
                Show on map
              </a>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              className="flex items-center gap-1.5 px-3.5 py-2 border border-gray-300 rounded-xl text-sm font-medium bg-white hover:border-gray-400 transition-colors"
              aria-label="Share property"
            >
              <Share2 size={15} className="text-gray-500" />
              Share
            </button>
            <button
              onClick={() => setWishlist(!wishlist)}
              className={`flex items-center gap-1.5 px-3.5 py-2 border rounded-xl text-sm font-medium bg-white transition-colors ${wishlist ? 'border-red-300 text-red-500' : 'border-gray-300 text-gray-600 hover:border-red-300'}`}
              aria-label={wishlist ? 'Remove from saved' : 'Save property'}
            >
              <Heart size={15} className={wishlist ? 'fill-red-500 text-red-500' : ''} />
              {wishlist ? 'Saved' : 'Save'}
            </button>
            <div className="text-right ml-1">
              <div className="flex items-center gap-1.5 justify-end">
                <span className="text-sm font-bold text-gray-700">{ratingLabel(rating)}</span>
                <span className="bg-[#003580] text-white font-extrabold text-sm px-2 py-0.5 rounded-lg">
                  {rating.toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">{reviewCount} reviews</p>
            </div>
          </div>
        </div>

        {/* Image gallery grid */}
        <div className="grid grid-cols-4 grid-rows-2 gap-2 rounded-2xl overflow-hidden mb-6 h-64 md:h-[400px] cursor-pointer">
          {images.slice(0, Math.min(5, images.length)).map((img, i) => (
            <div
              key={i}
              className={`overflow-hidden relative group ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
              onClick={() => setLightboxIndex(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setLightboxIndex(i)}
              aria-label={`View image ${i + 1}`}
            >
              <img
                src={img}
                alt={`${name} photo ${i + 1}`}
                className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                loading={i === 0 ? 'eager' : 'lazy'}
              />
              {i === 4 && images.length > 5 && (
                <div className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center text-white gap-1">
                  <span className="font-extrabold text-xl">+{images.length - 5}</span>
                  <span className="text-xs font-medium">more photos</span>
                </div>
              )}
              {i === 0 && (
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="bg-black/60 text-white text-xs px-2.5 py-1 rounded-full font-medium">
                    View all {images.length} photos
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {lightboxIndex !== null && (
          <Lightbox
            images={images}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onPrev={lightboxPrev}
            onNext={lightboxNext}
          />
        )}

        {/* Main 2-column layout */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left: Details */}
          <div className="flex-1 min-w-0 space-y-5">

            {/* About */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-extrabold text-gray-900 mb-3">About this property</h2>
              <p className="text-gray-600 leading-relaxed">{description}</p>
              <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-gray-100 text-center">
                <div>
                  <Award size={22} className="text-[#003580] mx-auto mb-1.5" />
                  <p className="text-sm font-bold text-gray-800">{stars}-Star</p>
                  <p className="text-xs text-gray-400">Property</p>
                </div>
                <div>
                  <Users size={22} className="text-[#003580] mx-auto mb-1.5" />
                  <p className="text-sm font-bold text-gray-800">{reviewCount}</p>
                  <p className="text-xs text-gray-400">Reviews</p>
                </div>
                <div>
                  <Shield size={22} className="text-[#003580] mx-auto mb-1.5" />
                  <p className="text-sm font-bold text-gray-800">Verified</p>
                  <p className="text-xs text-gray-400">Property</p>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-extrabold text-gray-900 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {amenities.map((a) => {
                  const icon = amenityIcons[a];
                  return (
                    <div key={a} className="flex items-center gap-2.5 text-sm text-gray-700">
                      <span className="text-[#003580] shrink-0 w-5 flex items-center justify-center">
                        {typeof icon === 'string' ? <span>{icon}</span> : (icon ?? <Check size={14} />)}
                      </span>
                      {a}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Room types */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100" id="rooms">
              <h2 className="text-lg font-extrabold text-gray-900 mb-4">Available rooms</h2>
              <div className="overflow-x-auto -mx-2 px-2">
                <table className="w-full text-sm min-w-[540px]">
                  <thead>
                    <tr className="bg-gray-50 rounded-xl">
                      <th className="text-left py-3 px-3 font-bold text-gray-700 rounded-l-xl">Room type</th>
                      <th className="text-left py-3 px-3 font-bold text-gray-700">Sleeps</th>
                      <th className="text-left py-3 px-3 font-bold text-gray-700">Per night</th>
                      <th className="text-left py-3 px-3 font-bold text-gray-700">{nights} nights</th>
                      <th className="py-3 px-3 rounded-r-xl" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {roomTypes.map((room) => (
                      <tr
                        key={room.name}
                        className={`transition-colors ${selectedRoom?.name === room.name ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                      >
                        <td className="py-4 px-3">
                          <p className="font-bold text-gray-800">{room.name}</p>
                          <p className="text-xs text-emerald-600 flex items-center gap-1 mt-0.5">
                            <Check size={10} /> Free cancellation
                          </p>
                        </td>
                        <td className="py-4 px-3">
                          <div className="flex items-center gap-1.5 text-gray-600">
                            <Users size={13} />
                            <span>{room.capacity}</span>
                          </div>
                        </td>
                        <td className="py-4 px-3 font-extrabold text-gray-900">${room.price}</td>
                        <td className="py-4 px-3 font-extrabold text-[#003580]">${room.price * nights}</td>
                        <td className="py-4 px-3">
                          <button
                            onClick={() => handleReserve(room)}
                            className="bg-[#003580] text-white px-4 py-2 rounded-lg font-bold hover:bg-[#002a66] transition-colors text-xs whitespace-nowrap shadow-sm"
                          >
                            Reserve
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {bookingMsg && (
                <div className="mt-4 bg-green-50 text-green-700 border border-green-200 rounded-xl px-4 py-3 text-sm font-semibold flex items-center gap-2">
                  {bookingMsg}
                </div>
              )}
            </div>

            {/* Map placeholder */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100" id="map">
              <div className="px-6 pt-5 pb-3 flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-gray-900">Location</h2>
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  <MapPin size={13} className="text-[#003580]" /> {location}
                </span>
              </div>
              <div className="relative h-52 bg-blue-50 flex items-center justify-center">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-30"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80')" }}
                  aria-hidden="true"
                />
                <div className="relative text-center">
                  <div className="w-10 h-10 bg-[#003580] rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg">
                    <MapPin size={18} className="text-white" />
                  </div>
                  <p className="text-sm font-bold text-gray-800">{name}</p>
                  <p className="text-xs text-gray-500">{location}</p>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100" id="reviews">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-extrabold text-gray-900">Guest reviews</h2>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-gray-700">{ratingLabel(rating)}</span>
                  <span className="bg-[#003580] text-white font-extrabold px-2.5 py-1 rounded-lg text-base">
                    {rating.toFixed(1)}
                  </span>
                </div>
              </div>
              {/* Score breakdown */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6 pb-6 border-b border-gray-100">
                {['Cleanliness', 'Comfort', 'Location', 'Facilities', 'Staff', 'Value for money'].map((cat) => {
                  const score = Math.min(5, Math.max(3.5, rating - 0.1 + (Math.random() * 0.2 - 0.1)));
                  return (
                    <div key={cat}>
                      <div className="flex justify-between text-xs text-gray-600 mb-1.5">
                        <span className="font-medium">{cat}</span>
                        <span className="font-bold text-gray-800">{score.toFixed(1)}</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#003580] rounded-full"
                          style={{ width: `${(score / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              {/* Review list */}
              <div className="space-y-5">
                {reviews.map((r) => (
                  <article key={r.id} className="flex gap-3.5">
                    <img
                      src={r.avatar}
                      alt={r.author}
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                      loading="lazy"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between flex-wrap gap-1 mb-1.5">
                        <div>
                          <span className="font-bold text-sm text-gray-900">{r.author}</span>
                          <span className="text-xs text-gray-400 ml-2">{r.country}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={11} className={i < r.rating ? 'fill-[#febb02] text-[#febb02]' : 'fill-gray-200 text-gray-200'} />
                          ))}
                          <span className="text-xs text-gray-400 ml-1">{r.date}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{r.comment}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

          </div>{/* end left column */}

          {/* Sticky booking widget */}
          <aside className="lg:w-80 shrink-0">
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 sticky top-24" id="booking-widget">
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-3xl font-extrabold text-gray-900">${activePrice}</span>
                <span className="text-gray-400 text-sm">/ night</span>
              </div>
              <div className="flex items-center gap-1.5 mb-5">
                <span className="bg-[#003580] text-white text-sm font-extrabold px-1.5 py-0.5 rounded">
                  {rating.toFixed(1)}
                </span>
                <span className="text-sm text-gray-500">
                  {ratingLabel(rating)} · {reviewCount} reviews
                </span>
              </div>

              {/* Date + nights inputs */}
              <div className="border border-gray-200 rounded-xl overflow-hidden mb-3">
                <div className="grid grid-cols-2 divide-x divide-gray-200">
                  <div className="p-3">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wide block mb-1">
                      Check-in
                    </label>
                    <input
                      type="date"
                      defaultValue={searchParams.checkIn}
                      className="text-sm font-semibold text-gray-800 outline-none w-full"
                      aria-label="Check-in date"
                    />
                  </div>
                  <div className="p-3">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wide block mb-1">
                      Check-out
                    </label>
                    <input
                      type="date"
                      defaultValue={searchParams.checkOut}
                      className="text-sm font-semibold text-gray-800 outline-none w-full"
                      aria-label="Check-out date"
                    />
                  </div>
                </div>
                <div className="border-t border-gray-200 p-3">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wide block mb-2">
                    Nights
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setNights(Math.max(1, nights - 1))}
                      className="w-7 h-7 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-[#003580] hover:text-[#003580] transition-colors font-bold text-gray-500"
                      aria-label="Decrease nights"
                    >−</button>
                    <span className="font-extrabold text-gray-800 min-w-[2ch] text-center">{nights}</span>
                    <button
                      onClick={() => setNights(nights + 1)}
                      className="w-7 h-7 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-[#003580] hover:text-[#003580] transition-colors font-bold text-gray-500"
                      aria-label="Increase nights"
                    >+</button>
                  </div>
                </div>
              </div>

              {/* Price breakdown */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>${activePrice} × {nights} night{nights > 1 ? 's' : ''}</span>
                  <span className="font-semibold text-gray-800">${subtotal}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Taxes &amp; fees (14%)</span>
                  <span className="font-semibold text-gray-800">${taxes}</span>
                </div>
                <div className="border-t border-gray-100 pt-2 flex justify-between font-extrabold text-gray-900">
                  <span>Total</span>
                  <span>${subtotal + taxes}</span>
                </div>
              </div>

              <button
                onClick={() => handleReserve(selectedRoom ?? roomTypes[0])}
                className="w-full bg-[#003580] text-white py-3.5 rounded-xl font-extrabold text-base hover:bg-[#002a66] active:bg-[#001f4d] transition-colors shadow-sm"
              >
                Reserve now
              </button>
              <p className="text-xs text-center text-gray-400 mt-2">You won&apos;t be charged yet</p>

              {bookingMsg && (
                <div className="mt-3 bg-green-50 text-green-700 border border-green-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-center">
                  {bookingMsg}
                </div>
              )}

              <div className="mt-4 space-y-2.5">
                {[
                  'Free cancellation available',
                  'No credit card needed to reserve',
                  'Instant confirmation',
                ].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-xs text-gray-600">
                    <Check size={13} className="text-emerald-500 shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* Need help card */}
            <div className="mt-4 bg-blue-50 rounded-2xl p-4 border border-blue-100">
              <p className="text-sm font-bold text-[#003580] mb-1">Need help?</p>
              <p className="text-xs text-gray-500">Our support team is available 24/7 for booking assistance.</p>
              <a href="tel:+1800000000" className="mt-2 inline-block text-xs font-bold text-[#003580] hover:underline">
                📞 +1 800 000 0000
              </a>
            </div>
          </aside>

        </div>{/* end 2-col layout */}
      </div>
    </div>
  );
}
