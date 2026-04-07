import { Search, MapPin, Building, Key } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-earth/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-parchment/90 z-0"></div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="heading-primary mb-6 drop-shadow-md">
            Find Your <span className="text-cognac italic">Perfect</span> Space
          </h1>
          <p className="text-xl md:text-2xl text-earth/80 mb-10 max-w-2xl mx-auto font-light">
            Discover premium properties curated for modern living. Your gateway to extraordinary homes.
          </p>
          
          <div className="glass rounded-full p-2 max-w-3xl mx-auto flex items-center shadow-2xl">
            <div className="flex-grow flex items-center px-4">
              <Search className="h-6 w-6 text-cognac mr-3" />
              <input 
                type="text" 
                placeholder="Search by city, neighborhood, or pincode..." 
                className="w-full bg-transparent border-none focus:outline-none text-earth placeholder-earth/50 text-lg py-2"
              />
            </div>
            <Link to="/properties" className="bg-earth hover:bg-cognac text-white px-8 py-4 rounded-full transition-colors font-medium text-lg">
              Search
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="glass p-8 rounded-3xl text-center hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-sky/50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <MapPin className="h-8 w-8 text-cognac" />
            </div>
            <h3 className="heading-secondary text-2xl mb-4">Prime Locations</h3>
            <p className="text-earth/70 leading-relaxed text-lg">
              Access exclusive listings in the most sought-after neighborhoods.
            </p>
          </div>
          
          <div className="glass p-8 rounded-3xl text-center hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-sky/50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Building className="h-8 w-8 text-cognac" />
            </div>
            <h3 className="heading-secondary text-2xl mb-4">Exceptional Quality</h3>
            <p className="text-earth/70 leading-relaxed text-lg">
              Every property is thoroughly inspected to meet our premium standards.
            </p>
          </div>
          
          <div className="glass p-8 rounded-3xl text-center hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-sky/50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Key className="h-8 w-8 text-cognac" />
            </div>
            <h3 className="heading-secondary text-2xl mb-4">Seamless Process</h3>
            <p className="text-earth/70 leading-relaxed text-lg">
              From viewing to closing, experience a smooth and transparent journey.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
