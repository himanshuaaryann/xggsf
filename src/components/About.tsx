import { useInView } from '../hooks/useInView';

export default function About() {
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <section id="about" className="py-20 sm:py-28" style={{ backgroundColor: '#F9F7F4' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Photo */}
          <div
            className={`flex flex-col items-center transition-all duration-1000 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'
            }`}
          >
            <div className="relative">
              <div
                className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4"
                style={{ borderColor: '#6B2D8B' }}
              >
                <img
                  src="/Portrait_4_megapixels.png"
                  alt="Mr. Vikas Waghule"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="absolute -bottom-2 -right-2 w-64 h-64 sm:w-80 sm:h-80 rounded-full border-2 -z-10"
                style={{ borderColor: '#C9A84C' }}
              />
            </div>

            {/* Name Plate */}
            <div className="mt-8 text-center">
              <h3
                className="text-2xl font-bold"
                style={{ color: '#1C1C1C', fontFamily: "'Playfair Display', serif" }}
              >
                Mr. Vikas Waghule
              </h3>
              <p className="text-sm font-medium mt-1" style={{ color: '#6B2D8B' }}>
                Founder & CEO, Swagat Properties
              </p>
            </div>

            {/* Badges */}
            <div className="flex gap-4 mt-6">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-xs font-bold text-center leading-tight border-2"
                style={{ borderColor: '#6B2D8B', color: '#6B2D8B' }}
              >
                NMAR<br />Member
              </div>
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-xs font-bold text-center leading-tight border-2"
                style={{ borderColor: '#C9A84C', color: '#C9A84C' }}
              >
                NAR<br />India
              </div>
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-xs font-bold text-center leading-tight border-2"
                style={{ borderColor: '#E8622A', color: '#E8622A' }}
              >
                23+<br />Years
              </div>
            </div>
          </div>

          {/* Right - Text */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
            }`}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4" style={{ backgroundColor: 'rgba(107,45,139,0.1)', color: '#6B2D8B' }}>
              About Us
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold mb-6 leading-tight"
              style={{ color: '#1C1C1C', fontFamily: "'Playfair Display', serif" }}
            >
              Two Decades of Trust, One Name:{' '}
              <span style={{ color: '#6B2D8B' }}>Swagat Properties</span>
            </h2>

            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Mr. Vikas Waghule founded Swagat Properties in 2003 with a simple vision — to make homeownership in Navi Mumbai transparent, honest, and accessible to every family. What started as a one-man operation has grown into one of the most respected real estate consultancies in the region.
              </p>
              <p>
                Over 23 years, Vikas has personally overseen 2,000+ successful property transactions, helped 500+ families find their dream homes, and facilitated commercial deals worth over ₹250 crore. His deep local knowledge of Navi Mumbai — from Sanpada to Kharghar, from Vashi to Panvel — is unmatched.
              </p>
              <p>
                Today, Swagat Properties is a member of NMAR (Navi Mumbai Association of Realtors) and NAR India (National Association of Realtors), reflecting a commitment to professional standards and ethical practice.
              </p>
              <p className="font-medium text-[#1C1C1C]">
                <span style={{ color: '#6B2D8B' }}>Vision:</span> To be Navi Mumbai's most trusted and technologically forward real estate brand, empowering buyers and investors with transparent information, digital tools, and personalized service for the next 25 years.
              </p>
            </div>

            {/* Pull Quote */}
            <blockquote
              className="mt-8 pl-6 py-4 border-l-4 italic text-lg sm:text-xl leading-relaxed"
              style={{
                borderLeftColor: '#6B2D8B',
                color: '#1C1C1C',
                fontFamily: "'Playfair Display', serif",
              }}
            >
              "Real estate is not just about buying or selling property — it is about finding the place you call home. That has always been our purpose."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
