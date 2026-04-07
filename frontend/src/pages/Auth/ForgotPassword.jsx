import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, ArrowLeft } from 'lucide-react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Mock API Call - Phase 1 logic
    setTimeout(() => {
        setStatus('If an account exists with this email, you will receive a secure password reset link shortly.');
        setEmail('');
        setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4 bg-earth/5">
      <div className="absolute top-0 right-0 w-full h-96 bg-sky/10 skew-y-6 -z-10 origin-top-right transform translate-y-[-30%]"></div>
      
      <div className="w-full max-w-md">
        <div className="glass p-10 rounded-3xl border border-white/40 shadow-sm relative overflow-hidden">
          
          <Link to="/login" className="absolute top-6 left-6 text-earth/50 hover:text-cognac transition-colors">
            <ArrowLeft className="h-6 w-6" />
          </Link>

          <div className="text-center mt-6 mb-10">
            <h1 className="heading-secondary mb-2 text-2xl">Reset Password</h1>
            <p className="text-earth/60">We'll securely email you a reset link</p>
          </div>
          
          {status && (
            <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 text-sm border border-green-100 text-center">
              {status}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-earth/80 mb-2">Registered Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-cognac/60" />
                </div>
                <input
                  type="email"
                  value={email}
                  disabled={status !== ""}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/50 border border-earth/10 rounded-xl focus:ring-2 focus:ring-cognac outline-none transition-all placeholder-earth/40 disabled:opacity-50"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>
            
            <button
              type="submit"
              disabled={loading || status !== ""}
              className="w-full bg-cognac hover:bg-earth text-white py-4 rounded-xl transition-all duration-300 font-medium flex items-center justify-center group disabled:opacity-70"
            >
              {loading ? 'Sending Request...' : (
                <>
                  Send Reset Link 
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
