import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate signup process
    setTimeout(() => {
      setIsLoading(false);
      navigate('/login');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
      >
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-10 h-8 bg-[#004C8F] flex items-center justify-center text-white font-bold text-[10px] rounded-sm mr-1">
              NEO
            </div>
            <div className="w-10 h-8 bg-[#ED232A] flex items-center justify-center text-white font-bold text-[10px] rounded-sm">
              BANK
            </div>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Create Digital Account</h2>
          <p className="text-slate-500 mt-2 text-sm">Open your account in minutes.</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm text-center border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Full Name (as per ID)</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#004C8F]/20 focus:border-[#004C8F] transition-all bg-slate-50 focus:bg-white text-slate-800 font-medium"
              placeholder="Full Name"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Mobile Number</label>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#004C8F]/20 focus:border-[#004C8F] transition-all bg-slate-50 focus:bg-white text-slate-800 font-medium"
                placeholder="10-digit #"
                required
                autoComplete="tel"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#004C8F]/20 focus:border-[#004C8F] transition-all bg-slate-50 focus:bg-white text-slate-800 font-medium"
                placeholder="you@email.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Set IPIN (Password)</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#004C8F]/20 focus:border-[#004C8F] transition-all bg-slate-50 focus:bg-white text-slate-800 font-medium"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#004C8F] text-white py-3.5 rounded-lg font-bold hover:bg-[#003A70] transition-colors shadow-md mt-4 disabled:opacity-70"
          >
            {isLoading ? 'Processing...' : 'Register Securely'}
          </button>
        </form>

        <div className="mt-6 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Already a customer?{' '}
          <Link to="/login" className="text-[#004C8F] hover:underline">
            Login Now
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
