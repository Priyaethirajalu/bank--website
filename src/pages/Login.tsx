import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { Search, ChevronDown, ShieldCheck, ChevronRight, Calculator, Smartphone, TrendingUp, Umbrella, CreditCard, PiggyBank, Briefcase, Lock as LockIcon } from 'lucide-react';

// Import promotional components
import LoanCalculator from '../components/LoanCalculator';
import AnnouncementSection from '../components/AnnouncementSection';
import AppPromotion from '../components/AppPromotion';

const Login = () => {
  const [customerId, setCustomerId] = useState('');
  const [ipin, setIpin] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulated validation
    if (!customerId || customerId.length < 3) {
      setError('Please enter a valid Customer ID, Email, or Mobile.');
      setIsLoading(false);
      return;
    }

    if (ipin.length < 6) {
      setError('Invalid IPIN/Password. Please enter at least 6 characters.');
      setIsLoading(false);
      return;
    }

    try {
      // Simulating API call
      setTimeout(() => {
        const mockUser = {
          id: 1,
          name: 'Priya',
          email: 'priya@example.com',
          kyc_status: 'VERIFIED'
        };
        login('mock-jwt-token', mockUser);
        navigate('/');
        setIsLoading(false);
      }, 1500);
    } catch (err) {
      setError('An error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] flex flex-col font-sans">

      {/* Top Navigation - Public Site */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="bg-[#004C8F] text-white py-1.5 px-6 flex justify-end text-xs font-semibold tracking-wide">
          <div className="flex space-x-6 max-w-7xl mx-auto w-full justify-end">
            <span className="cursor-pointer hover:text-blue-200">About Us</span>
            <span className="cursor-pointer hover:text-blue-200">Customer Care</span>
            <span className="cursor-pointer hover:text-blue-200">Locate Us</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-8 bg-[#004C8F] flex items-center justify-center text-white font-bold text-xs rounded-sm mr-1">
              NEO
            </div>
            <div className="w-10 h-8 bg-[#ED232A] flex items-center justify-center text-white font-bold text-xs rounded-sm">
              BANK
            </div>
          </div>

          {/* Main Nav Links with Hover Dropdowns */}
          <nav className="hidden lg:flex items-center space-x-8 text-sm font-bold text-slate-700 h-full">

            {/* Personal Dropdown */}
            <div className="flex items-center cursor-pointer hover:text-[#004C8F] transition-colors group relative h-full">
              Personal <ChevronDown size={16} className="ml-1 text-slate-400 group-hover:text-[#004C8F]" />
              {/* Dropdown Card */}
              <div className="absolute top-full left-0 mt-0 w-56 bg-white rounded-b-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2 flex flex-col">
                  <Link to="/products/savings-account" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Savings Account</Link>
                  <Link to="/products/current-account" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Business Current Account</Link>
                  <Link to="/products/salary-account" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Salary Account</Link>
                  <Link to="/products/fixed-deposit" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Fixed Deposits</Link>
                </div>
              </div>
            </div>

            {/* Loans Dropdown */}
            <div className="flex items-center cursor-pointer hover:text-[#004C8F] transition-colors group relative h-full">
              Loans <ChevronDown size={16} className="ml-1 text-slate-400 group-hover:text-[#004C8F]" />
              <div className="absolute top-full text-left left-1/2 -translate-x-1/2 mt-0 w-60 bg-white rounded-b-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2 flex flex-col">
                  <Link to="/products/personal-loan" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Instant Personal Loan</Link>
                  <Link to="/products/home-loan" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Home Loan</Link>
                  <Link to="/products/car-loan" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Car Loan</Link>
                  <Link to="/products/education-loan" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Education Loan</Link>
                </div>
              </div>
            </div>

            {/* Cards Dropdown */}
            <div className="flex items-center cursor-pointer hover:text-[#004C8F] transition-colors group relative h-full">
              Cards <ChevronDown size={16} className="ml-1 text-slate-400 group-hover:text-[#004C8F]" />
              <div className="absolute top-full text-left left-1/2 -translate-x-1/2 mt-0 w-56 bg-white rounded-b-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2 flex flex-col">
                  <Link to="/products/credit-card" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Credit Cards</Link>
                  <Link to="/products/debit-card" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Debit Cards</Link>
                  <Link to="/products/prepaid-card" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Prepaid Cards</Link>
                </div>
              </div>
            </div>

            {/* Investments Dropdown */}
            <div className="flex items-center cursor-pointer hover:text-[#004C8F] transition-colors group relative h-full">
              Investments <ChevronDown size={16} className="ml-1 text-slate-400 group-hover:text-[#004C8F]" />
              <div className="absolute top-full text-left left-1/2 -translate-x-1/2 mt-0 w-56 bg-white rounded-b-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2 flex flex-col">
                  <Link to="/products/mutual-funds" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Mutual Funds</Link>
                  <Link to="/products/demat-account" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Demat Account</Link>
                  <Link to="/products/bonds" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Government Bonds</Link>
                </div>
              </div>
            </div>

            {/* Insurance Dropdown */}
            <div className="flex items-center cursor-pointer hover:text-[#004C8F] transition-colors group relative h-full">
              Insurance <ChevronDown size={16} className="ml-1 text-slate-400 group-hover:text-[#004C8F]" />
              <div className="absolute top-full text-left right-0 w-56 bg-white rounded-b-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2 flex flex-col">
                  <Link to="/products/life-insurance" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Life Insurance</Link>
                  <Link to="/products/health-insurance" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Health Insurance</Link>
                  <Link to="/products/motor-insurance" className="px-4 py-2.5 hover:bg-slate-50 hover:text-[#004C8F] text-slate-600 text-sm font-medium transition-colors">Motor Insurance</Link>
                </div>
              </div>
            </div>

            {/* Offers Dropdown */}
            <div className="flex items-center cursor-pointer hover:text-[#ED232A] text-[#ED232A] transition-colors group relative h-full">
              Offers <ChevronDown size={16} className="ml-1 text-[#ED232A]/50 group-hover:text-[#ED232A]" />
              <div className="absolute top-full text-left right-0 w-56 bg-white rounded-b-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2 flex flex-col">
                  <Link to="/products/card-offers" className="px-4 py-2.5 hover:bg-red-50 hover:text-[#ED232A] text-slate-600 text-sm font-medium transition-colors">Credit Card Offers</Link>
                  <Link to="/products/travel-offers" className="px-4 py-2.5 hover:bg-red-50 hover:text-[#ED232A] text-slate-600 text-sm font-medium transition-colors">Travel Offers</Link>
                  <Link to="/products/shopping-offers" className="px-4 py-2.5 hover:bg-red-50 hover:text-[#ED232A] text-slate-600 text-sm font-medium transition-colors">Shopping Offers</Link>
                </div>
              </div>
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-6">
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search..."
                className="pl-4 pr-10 py-2 border border-slate-300 rounded-full text-sm focus:outline-none focus:border-[#004C8F] focus:ring-1 focus:ring-[#004C8F] w-48 transition-all"
              />
              <Search size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 cursor-pointer" />
            </div>
            <button
              className="bg-[#004C8F] text-white px-6 py-2.5 rounded shadow-sm text-sm font-bold tracking-wide hover:bg-[#003A70] transition-colors"
              onClick={() => {
                if (window.location.pathname !== '/login') {
                  navigate('/login');
                }
              }}
            >
              Login
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner Area */}
      <div className="bg-[#004C8F] relative overflow-hidden border-t border-blue-800 md:min-h-[500px]">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-blue-800 rounded-l-full blur-3xl opacity-30 transform translate-x-1/3"></div>
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 relative z-10 flex flex-col md:flex-row items-center justify-between">
          <div className="text-white space-y-6 md:w-3/5 lg:w-1/2 md:pr-12">
            <span className="inline-block px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-bold tracking-widest uppercase">NeoBanking Reimagined</span>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">Secure and hassle-free digital banking.</h1>
            <p className="text-lg md:text-xl text-blue-100 leading-relaxed">Manage accounts, transfer money, and explore financial products instantly from anywhere, anytime.</p>
            <div className="pt-4 flex items-center space-x-6">
              <div className="flex items-center text-sm font-bold">
                <ShieldCheck size={20} className="mr-2 text-emerald-400" /> 256-bit Encryption
              </div>
              <div className="flex items-center text-sm font-bold">
                <ShieldCheck size={20} className="mr-2 text-emerald-400" /> RBI Regulated
              </div>
            </div>

            {/* Embedded abstract illustration below text on large screens */}
            <div className="hidden lg:block mt-8 relative w-48 h-32 opacity-20 transform -rotate-6">
              <div className="absolute top-0 left-0 w-full h-12 bg-white rounded-xl"></div>
              <div className="absolute top-16 left-4 w-8 h-8 rounded-full bg-white"></div>
              <div className="absolute top-16 left-16 right-4 h-3 rounded bg-white"></div>
            </div>
          </div>

          {/* Right Login Form (Floated inside Banner) */}
          <div className="w-full md:w-[380px] mt-12 md:mt-0 relative z-20 md:absolute md:right-6 lg:right-12 xl:right-6 top-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl border border-slate-200 p-8 shadow-[0_30px_60px_rgba(0,0,0,0.2)] md:shadow-[0_30px_60px_rgba(0,0,0,0.3)] relative"
            >
              {/* Security Badge on Top */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-1 rounded-full text-xs font-bold shadow-sm flex items-center tracking-wide uppercase whitespace-nowrap">
                <LockIcon size={12} className="mr-1.5" /> Secure Login
              </div>

              <div className="mb-8 pt-2 text-center">
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Login to NetBanking</h2>
                <p className="text-sm text-slate-500 mt-2">Manage your finances securely.</p>
              </div>

              {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-md mb-6 text-sm border border-red-100 font-medium text-center">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Customer ID / User ID</label>
                  <input
                    id="customer-id"
                    name="customerId"
                    type="text"
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#004C8F]/20 focus:border-[#004C8F] transition-all text-slate-800 font-semibold bg-slate-50 focus:bg-white placeholder-slate-400"
                    placeholder="Customer ID, Email or Mobile"
                    required
                    autoComplete="username"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-bold text-slate-700">IPIN (Password)</label>
                  </div>
                  <input
                    id="ipin"
                    name="ipin"
                    type="password"
                    value={ipin}
                    onChange={(e) => setIpin(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#004C8F]/20 focus:border-[#004C8F] transition-all text-slate-800 font-semibold bg-slate-50 focus:bg-white placeholder-slate-400"
                    placeholder="Enter 6-digit IPIN"
                    required
                    autoComplete="current-password"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#004C8F] text-white py-3.5 rounded-lg font-bold text-lg hover:bg-[#003A70] transition-colors shadow-md flex justify-center items-center group disabled:opacity-70 disabled:cursor-not-wait"
                >
                  {isLoading ? 'Authenticating...' : 'Secure Login'}
                  {!isLoading && <ChevronRight size={20} className="ml-1 group-hover:translate-x-1 transition-transform" />}
                </button>
              </form>

              <div className="mt-8 pt-6 border-t border-slate-100 text-center space-y-3">
                <Link to="/forgot-password" title="Forgot Password Recovery" className="text-slate-500 hover:text-slate-800 block text-xs font-semibold underline underline-offset-4">
                  Forgot Customer ID or IPIN?
                </Link>
                <div className="text-sm font-medium text-slate-600 mt-4">
                  First time user? <Link to="/signup" className="text-[#004C8F] font-bold hover:underline">Register Now</Link>
                </div>
              </div>
            </motion.div>

            {/* Security Disclaimer below form */}
            <div className="mt-6 bg-white/10 backdrop-blur-sm border border-white/20 p-4 rounded-xl text-center shadow-lg md:text-slate-300">
              <div className="flex justify-center mb-2 text-white/70">
                <ShieldCheck size={20} />
              </div>
              <p className="text-[10px] leading-relaxed mx-auto text-white/80 md:text-blue-100 max-w-xs">
                NeoBank will never ask for your Password/PIN/OTP or CVV. Do not share these details with anyone claiming to be from the bank.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Promotions Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 w-full">
        <h2 className="text-2xl font-bold text-slate-800 mb-10 text-center">Explore Products tailored for you.</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Promo Card 1 */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center text-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mb-2">
              <CreditCard size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Premium Credit Cards</h3>
            <p className="text-slate-600 text-sm mb-4 leading-relaxed flex-1">Apply now for lifetime free credit cards packed with lifestyle privileges, cashback, and airport lounge access.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 w-full mt-auto">
              <button className="text-sm font-bold text-[#004C8F] bg-blue-50 px-4 py-2.5 rounded shadow-sm hover:bg-blue-100 transition-colors uppercase tracking-wide border border-blue-100 w-full">Apply Now</button>
            </div>
          </div>

          {/* Promo Card 2 */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center text-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mb-2">
              <Briefcase size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Instant Personal Loans</h3>
            <p className="text-slate-600 text-sm mb-4 leading-relaxed flex-1">Get pre-approved loans up to ₹15 Lakhs in 10 seconds. Flexible EMIs from 1 to 5 years starting at 10.50% p.a.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 w-full mt-auto">
              <button className="text-sm font-bold text-[#004C8F] bg-blue-50 px-4 py-2.5 rounded shadow-sm hover:bg-blue-100 transition-colors uppercase tracking-wide border border-blue-100 w-full">Check Eligibility</button>
            </div>
          </div>

          {/* Promo Card 3 */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center text-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mb-2">
              <PiggyBank size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Digital Savings Account</h3>
            <p className="text-slate-600 text-sm mb-4 leading-relaxed flex-1">Open an account instantly via Video KYC. Earn competitive interest rates and get a free virtual debit card.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 w-full mt-auto">
              <button className="text-sm font-bold text-white bg-[#004C8F] px-4 py-2.5 rounded shadow-sm hover:bg-[#003A70] transition-colors uppercase tracking-wide border border-[#004C8F] w-full">Open Instantly</button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Banking Services */}
      <div className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-slate-800 text-center mb-12">Featured Banking Services</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 flex-wrap">

            {/* Service Context */}
            <div className="flex flex-col items-center text-center group cursor-pointer">
              <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mb-4 text-[#004C8F] group-hover:bg-[#004C8F] group-hover:text-white transition-colors duration-300 shadow-sm">
                <Smartphone size={32} />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">UPI Payments</h3>
              <p className="text-sm text-slate-500 mb-4 px-4 leading-relaxed">Send money instantly using unified payment interface scanning QR codes.</p>
              <span className="text-xs font-bold text-[#004C8F] uppercase tracking-wider group-hover:underline">Setup Now</span>
            </div>

            <div className="flex flex-col items-center text-center group cursor-pointer">
              <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mb-4 text-[#004C8F] group-hover:bg-[#004C8F] group-hover:text-white transition-colors duration-300 shadow-sm">
                <Calculator size={32} />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">Mobile Banking</h3>
              <p className="text-sm text-slate-500 mb-4 px-4 leading-relaxed">Enjoy banking on the go. Download the new native application for iOS.</p>
              <span className="text-xs font-bold text-[#004C8F] uppercase tracking-wider group-hover:underline">Download App</span>
            </div>

            <div className="flex flex-col items-center text-center group cursor-pointer">
              <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mb-4 text-[#004C8F] group-hover:bg-[#004C8F] group-hover:text-white transition-colors duration-300 shadow-sm">
                <TrendingUp size={32} />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">Investment Plans</h3>
              <p className="text-sm text-slate-500 mb-4 px-4 leading-relaxed">Start investing in top mutual funds and thematic SIP portfolios easily.</p>
              <span className="text-xs font-bold text-[#004C8F] uppercase tracking-wider group-hover:underline">Start Investing</span>
            </div>

            <div className="flex flex-col items-center text-center group cursor-pointer">
              <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mb-4 text-[#004C8F] group-hover:bg-[#004C8F] group-hover:text-white transition-colors duration-300 shadow-sm">
                <Umbrella size={32} />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">Insurance</h3>
              <p className="text-sm text-slate-500 mb-4 px-4 leading-relaxed">Secure your family's future with term life cover and health plans.</p>
              <span className="text-xs font-bold text-[#004C8F] uppercase tracking-wider group-hover:underline">Find Policy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Imported Components Stack */}
      <div className="max-w-7xl mx-auto w-full px-6 py-12 space-y-16">

        {/* Notice: Wrapping components to give them breathing room on the full width landing page */}
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-8 border-b border-gray-200 pb-4">Financial Tools</h2>
          <LoanCalculator />
        </div>

        <div className="pt-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 border-b border-gray-200 pb-4">Important Bank Updates</h2>
          <AnnouncementSection />
        </div>

        <div className="pt-8 mb-16">
          <AppPromotion />
        </div>

      </div>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-400 py-12 border-t border-slate-900 mt-auto">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">About NeoBank</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Career Opportunities</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Investor Relations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Regulatory Disclosures</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Useful Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms and Conditions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fees and Charges</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Secure Banking</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Smart Buy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Forms Center</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact Us</h4>
            <p className="text-sm mb-2">1800 202 6161 (Toll Free)</p>
            <p className="text-sm">customersupport@neobank.com</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-700 text-center text-xs">
          <p>© {new Date().getFullYear()} NeoBank Ltd. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Login;
