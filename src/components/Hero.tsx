import { useState, useEffect } from 'react';
import { Search, MapPin, Home, BedDouble, IndianRupee } from 'lucide-react';
import { useCountUp } from '../hooks/useCountUp';
import { useInView } from '../hooks/useInView';

const locations = ['Palm Beach', 'Sanpada', 'Kharghar', 'Vashi', 'Belapur', 'Panvel'];
const propertyTypes = ['Apartment', 'Villa', 'Bungalow', 'Commercial'];
const bhkOptions = ['1 BHK', '2 BHK', '3 BHK', '4+ BHK'];

const stats = [
  { value: 2000, suffix: '+', label: 'Properties Sold' },
  { value: 23, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Happy Families' },
  { value: 50, suffix: '+', label: 'Builder Partners' },
];

function StatItem({ value, suffix, label, start }: { value: number; suffix: string; label: string; start: boolean }) {
  const count = useCountUp(value, 2500, start);
  return (
    <div className="text-center px-4">
      <div className="text-3xl sm:text-4xl font-bold" style={{ color: '#6B2D8B', fontFamily: "'Playfair Display', serif" }}>
        {count}{suffix}
      </div>
      <div className="text-sm text-gray-500 mt-1 font-medium">{label}</div>
    </div>
  );
}

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'BUY' | 'RENT' | 'COMMERCIAL'>('BUY');
  const [budget, setBudget] = useState(50);
  const [loaded, setLoaded] = useState(false);
  const { ref: statsRef, isInView: statsInView } = useInView<HTMLDivElement>();

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Image with Ken Burns */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Luxury villa"
          className="w-full h-full object-cover ken-burns"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(26,26,46,0.85) 0%, rgba(26,26,46,0.5) 50%, rgba(26,26,46,0.2) 100%)',
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 transition-all duration-700 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ backgroundColor: 'rgba(201,168,76,0.2)', border: '1px solid rgba(201,168,76,0.4)' }}
          >
            <span className="w-2 h-2 rounded-full bg-[#C9A84C] animate-pulse" />
            <span className="text-sm font-medium text-[#C9A84C]">Trusted Since 2003 · Navi Mumbai's #1 Realtor</span>
          </div>

          {/* Heading */}
          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 transition-all duration-700 delay-100 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Find Your Dream Home in{' '}
            <span style={{ color: '#C9A84C' }}>Navi Mumbai</span>
          </h1>

          {/* Subheading */}
          <p
            className={`text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed transition-all duration-700 delay-200 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Over 2 decades of trusted real estate expertise. Apartments, villas, bungalows & commercial spaces — we find what's right for you.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap gap-4 mb-12 transition-all duration-700 delay-300 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <a
              href="#properties"
              className="px-8 py-3.5 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-xl hover:scale-105"
              style={{ backgroundColor: '#6B2D8B' }}
            >
              Explore Properties
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-lg font-semibold border-2 border-white text-white transition-all duration-300 hover:bg-white hover:text-[#1A1A2E]"
            >
              Talk to Vikas
            </a>
          </div>
        </div>

        {/* Search Card */}
        <div
          className={`bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-4xl transition-all duration-700 delay-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Tabs */}
          <div className="flex gap-1 mb-6 bg-gray-100 rounded-lg p-1 w-fit">
            {(['BUY', 'RENT', 'COMMERCIAL'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? 'text-white shadow-md'
                    : 'text-gray-600 hover:text-[#6B2D8B]'
                }`}
                style={activeTab === tab ? { backgroundColor: '#6B2D8B' } : {}}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="relative">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#6B2D8B] focus:ring-1 focus:ring-[#6B2D8B] appearance-none bg-white">
                  {locations.map((loc) => (
                    <option key={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">Property Type</label>
              <div className="relative">
                <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#6B2D8B] focus:ring-1 focus:ring-[#6B2D8B] appearance-none bg-white">
                  {propertyTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">Budget Range</label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="range"
                  min="20"
                  max="500"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full mt-3 mx-2"
                  style={{ accentColor: '#6B2D8B' }}
                />
                <div className="text-xs text-gray-500 mt-1 text-center">
                  ₹{budget}L – ₹{Math.max(budget, 500)}L
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">BHK</label>
              <div className="relative">
                <BedDouble className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#6B2D8B] focus:ring-1 focus:ring-[#6B2D8B] appearance-none bg-white">
                  {bhkOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
            style={{ backgroundColor: '#6B2D8B' }}
          >
            <Search className="w-4 h-4" />
            Search Properties
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div ref={statsRef} className="relative z-10 bg-white w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className={i < 2 ? 'border-r-0 lg:border-r lg:border-gray-200' : i === 2 ? 'border-r-0 lg:border-r lg:border-gray-200' : ''}>
                <StatItem
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  start={statsInView}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
