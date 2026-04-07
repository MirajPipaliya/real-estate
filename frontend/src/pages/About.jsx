import { Award, Users, ShieldCheck, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen pt-8 pb-20 bg-earth/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-16 pt-10">
          <div className="inline-block px-3 py-1 bg-cognac/20 text-cognac font-bold uppercase tracking-wider rounded-full mb-4">
            Our Story
          </div>
          <h1 className="heading-primary mb-6">Redefining Premium Real Estate</h1>
          <p className="text-xl text-earth/70 font-light leading-relaxed">
            At Gravity, we believe that finding your perfect space should be as extraordinary as the property itself. We bring transparency, design, and personalized concierge services to the Indian real estate market.
          </p>
        </div>

        {/* Featured Image Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="h-96 rounded-3xl overflow-hidden glass p-2 border border-white/40 shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1200" 
              alt="Premium Interior" 
              className="w-full h-full object-cover rounded-[1.25rem]"
            />
          </div>
          <div className="h-96 rounded-3xl overflow-hidden glass p-2 border border-white/40 shadow-sm md:mt-12">
            <img 
              src="https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=1200" 
              alt="Luxury Exterior" 
              className="w-full h-full object-cover rounded-[1.25rem]"
            />
          </div>
        </div>

        {/* Our Pillars */}
        <div className="mb-20">
          <h2 className="heading-secondary text-center mb-12">The Gravity Difference</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="glass p-8 rounded-3xl text-center border border-white/40 shadow-sm hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-sky/50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Globe className="h-8 w-8 text-cognac" />
              </div>
              <h3 className="font-serif font-bold text-xl text-earth mb-3">Global Reach</h3>
              <p className="text-earth/70">Connecting international buyers with premium Indian properties seamlessly.</p>
            </div>
            
            <div className="glass p-8 rounded-3xl text-center border border-white/40 shadow-sm hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-sky/50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="h-8 w-8 text-cognac" />
              </div>
              <h3 className="font-serif font-bold text-xl text-earth mb-3">Verified Listings</h3>
              <p className="text-earth/70">Every property undergoes a rigorous 50-point inspection before listing.</p>
            </div>

            <div className="glass p-8 rounded-3xl text-center border border-white/40 shadow-sm hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-sky/50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-cognac" />
              </div>
              <h3 className="font-serif font-bold text-xl text-earth mb-3">Expert Agents</h3>
              <p className="text-earth/70">Curated specialists ensuring your negotiations are handled with care.</p>
            </div>

            <div className="glass p-8 rounded-3xl text-center border border-white/40 shadow-sm hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-sky/50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-cognac" />
              </div>
              <h3 className="font-serif font-bold text-xl text-earth mb-3">Award Winning</h3>
              <p className="text-earth/70">Recognized for excellence in design, architecture, and client relations.</p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="glass p-12 rounded-3xl border border-white/40 shadow-md flex flex-wrap justify-around text-center items-center relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-sky/30 rounded-full blur-3xl"></div>
          <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-cognac/10 rounded-full blur-3xl"></div>
          
          <div className="z-10 p-4">
            <div className="heading-primary text-5xl mb-2 text-cognac">₹500Cr+</div>
            <div className="text-earth/70 font-medium tracking-wide uppercase">Properties Sold</div>
          </div>
          <div className="z-10 p-4">
            <div className="heading-primary text-5xl mb-2 text-cognac">1,200+</div>
            <div className="text-earth/70 font-medium tracking-wide uppercase">Happy Families</div>
          </div>
          <div className="z-10 p-4">
            <div className="heading-primary text-5xl mb-2 text-cognac">15+</div>
            <div className="text-earth/70 font-medium tracking-wide uppercase">Cities Covered</div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default About;
