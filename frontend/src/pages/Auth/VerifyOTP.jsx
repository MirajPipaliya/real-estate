import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';

const VerifyOTP = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  const email = location.state?.email;

  useEffect(() => {
    if (!email) {
      navigate('/register');
    }
  }, [email, navigate]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:8000/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        navigate('/login', { state: { message: 'Account activated successfully. Please login.' } });
      } else {
        setError(data.detail || 'Verification failed');
      }
    } catch (err) {
      setError('Network error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (!email) return null;

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4 bg-earth/5">
      <div className="w-full max-w-md">
        <div className="glass p-10 rounded-3xl text-center">
          <div className="w-16 h-16 bg-sky/50 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="h-8 w-8 text-cognac" />
          </div>
          
          <h1 className="heading-secondary mb-2 text-2xl">Verify your email</h1>
          <p className="text-earth/60 mb-8">
            We've sent a 6-digit code to <br/>
            <span className="font-semibold text-earth">{email}</span>
          </p>
          
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm border border-red-100">
              {error}
            </div>
          )}
          
          <form onSubmit={handleVerify} className="space-y-6 text-left">
            <div>
              <label className="block text-sm font-medium text-earth/80 mb-2">6-Digit OTP Code</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="w-full px-4 py-3 bg-white/50 border border-earth/10 rounded-xl focus:ring-2 focus:ring-cognac focus:border-transparent outline-none transition-all tracking-[0.5em] text-center text-xl font-semibold"
                placeholder="000000"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full bg-cognac hover:bg-earth text-white py-4 rounded-xl transition-all duration-300 font-medium flex items-center justify-center group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? 'Verifying...' : (
                <>
                  Verify Account 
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

export default VerifyOTP;
