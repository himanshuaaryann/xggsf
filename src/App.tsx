import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertyListings from './components/PropertyListings';
import About from './components/About';
import BuilderPartners from './components/BuilderPartners';
import EMICalculator from './components/EMICalculator';
import Gallery from './components/Gallery';
import ContactFooter from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9F7F4' }}>
      <Navbar />
      <Hero />
      <PropertyListings />
      <About />
      <BuilderPartners />
      <EMICalculator />
      <Gallery />
      <ContactFooter />
    </div>
  );
}
