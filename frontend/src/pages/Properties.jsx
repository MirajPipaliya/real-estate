import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Bed, Bath, Square, Filter, ChevronDown, List as ListIcon, Grid as GridIcon } from 'lucide-react';

// Fix Leaflet marker icon issue in React
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({ iconUrl: icon, shadowUrl: iconShadow });
L.Marker.prototype.options.icon = DefaultIcon;

const fallbackProperties = [
  { id: '1', title: 'Luxury Sea-facing Villa', price: 150000000, bedrooms: 4, bathrooms: 4, sqft: 4500, address: { lat: 19.0760, lng: 72.8777, city: 'Mumbai' }, images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800'], property_type: 'House', status: 'For Sale' },
  { id: '2', title: 'Premium Apartment', price: 45000000, bedrooms: 3, bathrooms: 3, sqft: 1800, address: { lat: 19.0889, lng: 72.8430, city: 'Mumbai' }, images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800'], property_type: 'Apartment', status: 'For Sale' },
  { id: '3', title: 'Garden Penthouse', price: 85000000, bedrooms: 4, bathrooms: 3, sqft: 2800, address: { lat: 12.9716, lng: 77.5946, city: 'Bangalore' }, images: ['https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200'], property_type: 'Apartment', status: 'For Sale' }
];

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [view, setView] = useState('grid');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/properties');
        if (response.ok) {
          const data = await response.json();
          setProperties(data.length > 0 ? data : fallbackProperties);
        } else {
          setProperties(fallbackProperties);
        }
      } catch (err) {
        setProperties(fallbackProperties);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  return (
    <div className="min-h-screen bg-parchment pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="heading-secondary">Discover Properties</h1>
          
          <div className="flex bg-white/50 p-1 rounded-xl glass">
            <button 
              onClick={() => setView('grid')}
              className={`p-2 rounded-lg transition-colors ${view === 'grid' ? 'bg-cognac text-white shadow-md' : 'text-earth hover:bg-earth/10'}`}
            >
              <GridIcon className="h-5 w-5" />
            </button>
            <button 
              onClick={() => setView('map')}
              className={`p-2 rounded-lg transition-colors ${view === 'map' ? 'bg-cognac text-white shadow-md' : 'text-earth hover:bg-earth/10'}`}
            >
              <MapPin className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="glass p-4 rounded-2xl mb-8 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center text-earth/80 font-medium">
            <Filter className="h-5 w-5 mr-2" /> Filters
          </div>
          <div className="flex flex-wrap gap-4 w-full md:w-auto">
            <select className="bg-white/50 border border-earth/10 rounded-xl px-4 py-2 focus:ring-2 focus:ring-cognac outline-none">
              <option value="">Property Type</option>
              <option value="House">House</option>
              <option value="Apartment">Apartment</option>
            </select>
            <select className="bg-white/50 border border-earth/10 rounded-xl px-4 py-2 focus:ring-2 focus:ring-cognac outline-none">
              <option value="">Price Range</option>
              <option value="50L-1Cr">₹50L - ₹1Cr</option>
              <option value="1Cr-5Cr">₹1Cr - ₹5Cr</option>
              <option value="5Cr+">₹5Cr+</option>
            </select>
          </div>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cognac"></div>
          </div>
        ) : (
          <div className="">
            {view === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {properties.map((prop) => (
                  <Link to={`/properties/${prop.id}`} key={prop.id} className="glass rounded-[2rem] overflow-hidden group hover:-translate-y-2 transition-all duration-300">
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={prop.images[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800'} 
                        alt={prop.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-earth px-3 py-1 rounded-full text-sm font-semibold shadow-sm">
                        {prop.status}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-serif text-xl font-bold text-earth mb-1">{prop.title}</h3>
                          <p className="text-earth/60 flex items-center text-sm">
                            <MapPin className="h-4 w-4 mr-1" /> {prop.address.city}
                          </p>
                        </div>
                        <div className="text-xl font-bold inline-block bg-gradient-to-r from-cognac to-earth bg-clip-text text-transparent">
                          ₹{prop.price.toLocaleString('en-IN')}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-earth/10 text-earth/70">
                        <div className="flex items-center"><Bed className="h-4 w-4 mr-1" /> {prop.bedrooms} Beds</div>
                        <div className="flex items-center"><Bath className="h-4 w-4 mr-1" /> {prop.bathrooms} Baths</div>
                        <div className="flex items-center"><Square className="h-4 w-4 mr-1" /> {prop.sqft} sqft</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="h-[600px] rounded-3xl overflow-hidden glass shadow-xl border border-white/20">
                <MapContainer center={[19.0760, 72.8777]} zoom={5} scrollWheelZoom={false} className="h-full w-full">
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  {properties.map(prop => (
                    <Marker key={prop.id} position={[prop.address.lat, prop.address.lng]}>
                      <Popup className="rounded-xl overflow-hidden">
                        <div className="p-1 min-w-[200px]">
                            <img src={prop.images[0]} className="w-full h-24 object-cover rounded-lg mb-2" />
                            <h4 className="font-bold">{prop.title}</h4>
                            <p className="text-cognac font-semibold">₹{prop.price.toLocaleString('en-IN')}</p>
                            <Link to={`/properties/${prop.id}`} className="text-blue-500 text-sm mt-1 block hover:underline">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;
