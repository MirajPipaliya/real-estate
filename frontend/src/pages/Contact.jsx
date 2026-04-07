import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Message sent successfully! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Hide status after 5 seconds
    setTimeout(() => setStatus(''), 5000);
  };

  return (
    <div className="min-h-screen pt-8 pb-20 bg-earth/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 pt-10">
          <h1 className="heading-primary mb-6">Get in Touch</h1>
          <p className="text-xl text-earth/70 font-light">
            Whether you are looking to buy, sell, or just have a few questions, our premium concierge team is here to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Information Sidebar */}
          <div className="lg:col-span-1 space-y-6 flex flex-col justify-between">
            <div className="glass p-8 rounded-3xl h-full flex flex-col justify-center border border-white/40 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-sky/50 rounded-2xl flex items-center justify-center mb-6">
                <MapPin className="h-7 w-7 text-cognac" />
              </div>
              <h3 className="heading-secondary text-2xl mb-2">Our Office</h3>
              <p className="text-earth/70 text-lg leading-relaxed">
                Gravity Real Estate Headquarters<br />
                BKC Annexe, Bandra East<br />
                Mumbai, Maharashtra 400051<br />
                India
              </p>
            </div>

            <div className="glass p-8 rounded-3xl h-full flex flex-col justify-center border border-white/40 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-sky/50 rounded-2xl flex items-center justify-center mb-6">
                <Phone className="h-7 w-7 text-cognac" />
              </div>
              <h3 className="heading-secondary text-2xl mb-2">Call Us</h3>
              <p className="text-earth/70 text-lg leading-relaxed">
                Support: +91 98765 43210<br />
                Sales: +91 99887 76655
              </p>
            </div>

            <div className="glass p-8 rounded-3xl h-full flex flex-col justify-center border border-white/40 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-sky/50 rounded-2xl flex items-center justify-center mb-6">
                <Mail className="h-7 w-7 text-cognac" />
              </div>
              <h3 className="heading-secondary text-2xl mb-2">Email Us</h3>
              <p className="text-earth/70 text-lg leading-relaxed">
                contact@gravityrealestate.in<br />
                support@gravityrealestate.in
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="glass p-10 rounded-3xl h-full border border-white/40 shadow-sm">
              <h2 className="heading-secondary text-3xl mb-8">Send us a Message</h2>
              
              {status && (
                <div className="mb-6 p-4 bg-green-50/80 border border-green-200 text-green-700 rounded-xl backdrop-blur">
                  {status}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-earth/80 mb-2">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full px-5 py-4 bg-white/50 border border-earth/10 rounded-xl focus:ring-2 focus:ring-cognac focus:border-transparent outline-none transition-all placeholder-earth/40"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-earth/80 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full px-5 py-4 bg-white/50 border border-earth/10 rounded-xl focus:ring-2 focus:ring-cognac focus:border-transparent outline-none transition-all placeholder-earth/40"
                      placeholder="name@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-earth/80 mb-2">Subject</label>
                  <input 
                    type="text" 
                    required
                    value={formData.subject}
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                    className="w-full px-5 py-4 bg-white/50 border border-earth/10 rounded-xl focus:ring-2 focus:ring-cognac focus:border-transparent outline-none transition-all placeholder-earth/40"
                    placeholder="How can we help you?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-earth/80 mb-2">Message</label>
                  <textarea 
                    rows="6"
                    required
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className="w-full px-5 py-4 bg-white/50 border border-earth/10 rounded-xl focus:ring-2 focus:ring-cognac focus:border-transparent outline-none transition-all placeholder-earth/40 resize-none"
                    placeholder="Please type your message here..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="bg-cognac hover:bg-earth text-white px-8 py-4 rounded-xl transition-all duration-300 font-medium font-serif text-lg tracking-wide shadow-md flex items-center justify-center group w-full md:w-auto"
                >
                  Send Message
                  <Send className="ml-3 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Contact;
