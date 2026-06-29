import { useInView } from '../hooks/useInView';

const builders = [
  { name: 'Lodha Group', color: '#0033A0' },
  { name: 'Hiranandani', color: '#1B4D3E' },
  { name: 'Raheja Universal', color: '#C41E3A' },
  { name: 'Godrej Properties', color: '#1B5E20' },
  { name: 'Mahindra Lifespaces', color: '#E31837' },
  { name: 'Rustomjee', color: '#1A1A2E' },
  { name: 'L&T Realty', color: '#003087' },
  { name: 'Kalpataru', color: '#0066CC' },
  { name: 'Runwal Group', color: '#D4AF37' },
  { name: 'Sheth Creators', color: '#8B0000' },
];

export default function BuilderPartners() {
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <section className="py-20 sm:py-28 overflow-hidden" style={{ backgroundColor: '#F9F7F4' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-14 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4" style={{ backgroundColor: 'rgba(107,45,139,0.1)', color: '#6B2D8B' }}>
            Our Network
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: '#1C1C1C', fontFamily: "'Playfair Display', serif" }}
          >
            Our Trusted Builder Network
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            We partner with Mumbai and Navi Mumbai's most reputed developers to bring you the finest properties
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex marquee-track" style={{ width: 'max-content' }}>
          {[...builders, ...builders].map((builder, i) => (
            <div
              key={`${builder.name}-${i}`}
              className="flex-shrink-0 mx-4"
            >
              <div className="bg-white rounded-xl px-8 py-5 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 min-w-[200px] text-center">
                <span
                  className="text-lg font-bold tracking-wide"
                  style={{ color: builder.color }}
                >
                  {builder.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
