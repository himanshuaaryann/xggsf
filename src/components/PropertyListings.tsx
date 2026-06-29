import { useState } from 'react';
import { MapPin, BedDouble, Bath, Maximize, Heart } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const filters = ['All', 'For Sale', 'For Rent', 'For Booking'] as const;
type FilterType = (typeof filters)[number];

const properties = [
  {
    id: 1,
    badge: 'FOR SALE',
    badgeColor: '#6B2D8B',
    price: '₹1.85 Cr',
    name: '3 BHK Luxury Apartment',
    location: 'Guru Samruddhi Heights, Sanpada',
    beds: 3,
    baths: 2,
    sqft: 1250,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80',
  },
  {
    id: 2,
    badge: 'FOR RENT',
    badgeColor: '#E8622A',
    price: '₹28,000/mo',
    name: '2 BHK Semi-furnished',
    location: 'Palm Beach Road, Sanpada',
    beds: 2,
    baths: 2,
    sqft: 980,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80',
  },
  {
    id: 3,
    badge: 'FOR BOOKING',
    badgeColor: '#C9A84C',
    price: '₹95 Lakhs',
    name: '2 BHK New Launch',
    location: 'Kharghar Hills',
    beds: 2,
    baths: 2,
    sqft: 850,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
  },
  {
    id: 4,
    badge: 'FOR SALE',
    badgeColor: '#6B2D8B',
    price: '₹3.40 Cr',
    name: '4 BHK Penthouse',
    location: 'Vashi Sector 17',
    beds: 4,
    baths: 3,
    sqft: 2100,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
  },
  {
    id: 5,
    badge: 'FOR RENT',
    badgeColor: '#E8622A',
    price: '₹55,000/mo',
    name: '3 BHK Fully Furnished',
    location: 'Belapur CBD',
    beds: 3,
    baths: 3,
    sqft: 1450,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
  },
  {
    id: 6,
    badge: 'FOR SALE',
    badgeColor: '#6B2D8B',
    price: '₹68 Lakhs',
    name: '1 BHK Compact',
    location: 'Panvel New Town',
    beds: 1,
    baths: 1,
    sqft: 520,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
  },
];

export default function PropertyListings() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());
  const { ref, isInView } = useInView<HTMLDivElement>();

  const filtered = activeFilter === 'All'
    ? properties
    : properties.filter((p) => p.badge.toLowerCase() === activeFilter.toLowerCase());

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section id="properties" className="py-20 sm:py-28" style={{ backgroundColor: '#F9F7F4' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4" style={{ backgroundColor: 'rgba(107,45,139,0.1)', color: '#6B2D8B' }}>
            Handpicked For You
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold"
            style={{ color: '#1C1C1C', fontFamily: "'Playfair Display', serif" }}
          >
            Explore Our Featured Properties
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? 'text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:text-[#6B2D8B] border border-gray-200'
              }`}
              style={activeFilter === filter ? { backgroundColor: '#6B2D8B' } : {}}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((property, index) => (
            <div
              key={property.id}
              className={`group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: property.badgeColor }}
                >
                  {property.badge}
                </div>
                <button
                  onClick={() => toggleWishlist(property.id)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md"
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      wishlist.has(property.id) ? 'fill-[#C0232A] text-[#C0232A]' : 'text-gray-500'
                    }`}
                  />
                </button>

                {/* Hover overlay button */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <button
                    className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
                    style={{ backgroundColor: '#6B2D8B' }}
                  >
                    View Details
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="text-xl font-bold mb-1" style={{ color: '#6B2D8B', fontFamily: "'Playfair Display', serif" }}>
                  {property.price}
                </div>
                <h3 className="text-lg font-semibold text-[#1C1C1C] mb-2">{property.name}</h3>
                <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-4">
                  <MapPin className="w-4 h-4 text-[#E8622A]" />
                  {property.location}
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600 border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-1.5">
                    <BedDouble className="w-4 h-4 text-[#6B2D8B]" />
                    {property.beds} Beds
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Bath className="w-4 h-4 text-[#6B2D8B]" />
                    {property.baths} Baths
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Maximize className="w-4 h-4 text-[#6B2D8B]" />
                    {property.sqft} Sqft
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-14">
          <button
            className="px-8 py-3.5 rounded-lg font-semibold border-2 transition-all duration-300 hover:shadow-lg hover:scale-105"
            style={{ borderColor: '#6B2D8B', color: '#6B2D8B' }}
          >
            View All Properties
          </button>
        </div>
      </div>
    </section>
  );
}
