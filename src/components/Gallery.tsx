import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const categories = ['All', 'Interior', 'Exterior', 'Aerial'] as const;
type Category = (typeof categories)[number];

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80', category: 'Interior', alt: 'Luxury living room' },
  { src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80', category: 'Interior', alt: 'Modern kitchen' },
  { src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80', category: 'Interior', alt: 'Master bedroom' },
  { src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80', category: 'Exterior', alt: 'Modern building exterior' },
  { src: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80', category: 'Exterior', alt: 'Luxury villa exterior' },
  { src: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80', category: 'Interior', alt: 'Decorated bedroom' },
  { src: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80', category: 'Interior', alt: 'Sea view balcony interior' },
  { src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80', category: 'Aerial', alt: 'Aerial view of city' },
  { src: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&q=80', category: 'Exterior', alt: 'Modern apartment complex' },
  { src: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80', category: 'Interior', alt: 'Living room with view' },
  { src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80', category: 'Interior', alt: 'Elegant dining area' },
  { src: 'https://images.unsplash.com/photo-1600566752229-250ed79470f8?w=800&q=80', category: 'Aerial', alt: 'Aerial cityscape' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { ref, isInView } = useInView<HTMLDivElement>();

  const filtered = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => {
    const actualIndex = galleryImages.indexOf(filtered[index]);
    setLightboxIndex(actualIndex);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goPrev = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? galleryImages.length - 1 : lightboxIndex - 1);
    }
  }, [lightboxIndex]);

  const goNext = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === galleryImages.length - 1 ? 0 : lightboxIndex + 1);
    }
  }, [lightboxIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  return (
    <section id="gallery" className="py-20 sm:py-28" style={{ backgroundColor: '#F9F7F4' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4" style={{ backgroundColor: 'rgba(107,45,139,0.1)', color: '#6B2D8B' }}>
            Portfolio
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: '#1C1C1C', fontFamily: "'Playfair Display', serif" }}
          >
            A Glimpse of Our Properties
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Explore stunning interiors, exteriors, and aerial views of properties across Navi Mumbai
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:text-[#6B2D8B] border border-gray-200'
              }`}
              style={activeCategory === cat ? { backgroundColor: '#6B2D8B' } : {}}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((img, index) => {
            const originalIndex = galleryImages.indexOf(img);
            const isLarge = originalIndex === 0 || originalIndex === 5;
            return (
            <div
              key={`${img.src}-${index}`}
              className={`group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-500 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => openLightbox(index)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ minHeight: isLarge ? '400px' : '200px' }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.alt}
                </span>
              </div>
            </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] lightbox-overlay flex items-center justify-center" onClick={closeLightbox}>
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            onClick={closeLightbox}
          >
            <X className="w-6 h-6" />
          </button>

          <button
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); goNext(); }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <img
            src={galleryImages[lightboxIndex].src}
            alt={galleryImages[lightboxIndex].alt}
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm font-medium bg-black/50 px-4 py-2 rounded-full">
            {lightboxIndex + 1} / {galleryImages.length} — {galleryImages[lightboxIndex].alt}
          </div>
        </div>
      )}
    </section>
  );
}
