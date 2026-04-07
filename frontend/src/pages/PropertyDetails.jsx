import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPin, Bed, Bath, Square, Heart, Share2, Mail, Phone, ChevronRight, ChevronLeft } from 'lucide-react';

const fallbackDetails = {
    id: '1', title: 'Luxury Sea-facing Villa', price: 150000000, bedrooms: 4, bathrooms: 4, sqft: 4500, 
    address: { street: 'Carter Road, Bandra West', city: 'Mumbai', state: 'MH', zip_code: '400050' }, 
    images: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1600566753376-12c8ab27ea5e?auto=format&fit=crop&q=80&w=1200'
    ], 
    property_type: 'House', status: 'For Sale',
    description: 'Experience unparalleled luxury in this modern architectural masterpiece. Featuring floor-to-ceiling glass walls, a zero-edge infinity pool, and panoramic city views. Designed by award-winning architects, every detail has been meticulously crafted to provide the ultimate luxury living experience.'
};

const PropertyDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [saved, setSaved] = useState(false);
  const [contactMsg, setContactMsg] = useState('');

  useEffect(() => {
    // In real app, fetch the exact property by ID
    setTimeout(() => {
        setProperty(fallbackDetails);
        setLoading(false);
    }, 500);
  }, [id]);

  const nextImage = () => {
      setCurrentImageIndex(prev => prev === property.images.length - 1 ? 0 : prev + 1);
  };
  
  const prevImage = () => {
      setCurrentImageIndex(prev => prev === 0 ? property.images.length - 1 : prev - 1);
  };

  const handleContactSubmit = (e) => {
      e.preventDefault();
      alert(`Message sent to agent: ${contactMsg}`);
      setContactMsg('');
  }

  if (loading || !property) {
      return (
          <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cognac"></div>
          </div>
      )
  }

  return (
    <div className="min-h-screen bg-parchment pb-20 font-sans">
      {/* Image Gallery Header */}
      <div className="relative h-[60vh] w-full bg-earth group cursor-pointer">
          <img 
            src={property.images[currentImageIndex]} 
            alt="Property" 
            className="w-full h-full object-cover transition-opacity duration-500" 
          />
          <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-earth/80 to-transparent pointer-events-none"></div>
          
          <button onClick={(e)=>{e.stopPropagation(); prevImage()}} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronLeft className="h-6 w-6 text-white" />
          </button>
          <button onClick={(e)=>{e.stopPropagation(); nextImage()}} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight className="h-6 w-6 text-white" />
          </button>

          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
              <div className="text-white">
                  <div className="inline-block px-3 py-1 bg-cognac text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                      {property.status}
                  </div>
                  <h1 className="heading-primary text-white text-4xl md:text-5xl mb-2">{property.title}</h1>
                  <p className="flex items-center text-white/80 text-lg">
                      <MapPin className="h-5 w-5 mr-2" />
                      {property.address.street}, {property.address.city}, {property.address.state} {property.address.zip_code}
                  </p>
              </div>
              <div className="flex gap-4">
                  <button onClick={() => setSaved(!saved)} className="bg-white/20 hover:bg-white/40 p-4 rounded-full backdrop-blur-md transition-colors">
                      <Heart className={`h-6 w-6 ${saved ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                  </button>
                  <button className="bg-white/20 hover:bg-white/40 p-4 rounded-full backdrop-blur-md transition-colors hidden md:block">
                      <Share2 className="h-6 w-6 text-white" />
                  </button>
              </div>
          </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Left Content */}
          <div className="lg:col-span-2 space-y-12">
              <div className="glass p-8 rounded-3xl flex flex-wrap justify-between items-center text-earth/80 border border-white/40 shadow-sm">
                  <div className="text-center px-4 py-2">
                      <div className="font-bold text-3xl text-earth">₹{property.price.toLocaleString('en-IN')}</div>
                      <div className="text-sm uppercase tracking-wider mt-1">Asking Price</div>
                  </div>
                  <div className="h-12 w-px bg-earth/10 hidden md:block"></div>
                  <div className="text-center px-4 py-2">
                      <div className="flex items-center justify-center font-bold text-2xl text-earth mb-1"><Bed className="mr-2" /> {property.bedrooms}</div>
                      <div className="text-sm uppercase tracking-wider">Bedrooms</div>
                  </div>
                  <div className="text-center px-4 py-2">
                      <div className="flex items-center justify-center font-bold text-2xl text-earth mb-1"><Bath className="mr-2" /> {property.bathrooms}</div>
                      <div className="text-sm uppercase tracking-wider">Bathrooms</div>
                  </div>
                  <div className="text-center px-4 py-2">
                      <div className="flex items-center justify-center font-bold text-2xl text-earth mb-1"><Square className="mr-2" /> {property.sqft}</div>
                      <div className="text-sm uppercase tracking-wider">Square Feet</div>
                  </div>
              </div>

              <div>
                  <h2 className="heading-secondary mb-4 text-2xl">About this Property</h2>
                  <p className="text-lg text-earth/70 leading-relaxed">
                      {property.description}
                  </p>
              </div>
          </div>

          {/* Right Sidebar - Contact Agent */}
          <div className="lg:col-span-1">
              <div className="glass p-8 rounded-3xl sticky top-28 shadow-lg border border-white/40">
                  <div className="flex items-center mb-6">
                      <div className="h-16 w-16 bg-earth/20 rounded-full flex items-center justify-center text-xl font-serif font-bold text-earth mr-4">
                          AG
                      </div>
                      <div>
                          <h3 className="font-bold text-xl text-earth">Alex Global</h3>
                          <p className="text-earth/60">Listing Agent</p>
                      </div>
                  </div>

                  <div className="flex gap-4 mb-8">
                      <button className="flex-1 border border-earth/20 hover:bg-earth/5 py-3 rounded-xl flex justify-center items-center text-earth font-medium transition-colors">
                          <Phone className="h-5 w-5 mr-2" /> Call
                      </button>
                      <button className="flex-1 bg-cognac hover:bg-earth text-white py-3 rounded-xl flex justify-center items-center font-medium transition-colors">
                          <Mail className="h-5 w-5 mr-2" /> Email
                      </button>
                  </div>

                  <form onSubmit={handleContactSubmit} className="space-y-4 border-t border-earth/10 pt-6">
                      <h4 className="font-semibold text-lg text-earth mb-2">Request Information</h4>
                      <input 
                        type="text" 
                        placeholder="Your Name" 
                        required
                        className="w-full px-4 py-3 bg-white/50 border border-earth/10 rounded-xl focus:ring-2 focus:ring-cognac focus:border-transparent outline-none transition-all"
                      />
                      <input 
                        type="email" 
                        placeholder="Your Email" 
                        required
                        className="w-full px-4 py-3 bg-white/50 border border-earth/10 rounded-xl focus:ring-2 focus:ring-cognac focus:border-transparent outline-none transition-all"
                      />
                      <textarea 
                        rows="4"
                        placeholder="I am interested in this property..."
                        value={contactMsg}
                        onChange={e => setContactMsg(e.target.value)}
                        required
                        className="w-full px-4 py-3 bg-white/50 border border-earth/10 rounded-xl focus:ring-2 focus:ring-cognac focus:border-transparent outline-none transition-all resize-none"
                      ></textarea>
                      <button 
                        type="submit"
                        className="w-full bg-earth hover:bg-cognac text-white py-4 rounded-xl transition-all duration-300 font-medium font-serif text-lg tracking-wide shadow-md"
                      >
                          Send Message
                      </button>
                  </form>
              </div>
          </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
