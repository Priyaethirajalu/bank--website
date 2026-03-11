import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronRight, Gift, CreditCard, ShoppingBag } from 'lucide-react';

const CardOffers = () => {
    return (
        <div className="min-h-screen bg-[#F4F7FB] flex flex-col font-sans">
            <header className="bg-[#004C8F] text-white p-6 shadow-md relative overflow-hidden">
                <div className="absolute right-0 top-0 w-1/3 h-full bg-blue-800 rounded-l-full blur-3xl opacity-30 transform translate-x-1/3"></div>
                <div className="max-w-5xl mx-auto relative z-10 flex items-center justify-between">
                    <Link to="/login" className="flex items-center text-blue-100 hover:text-white transition-colors font-semibold text-sm">
                        <ArrowLeft size={16} className="mr-2" /> Back to Core Banking
                    </Link>
                    <div className="text-right">
                        <span className="text-xs font-bold tracking-widest uppercase opacity-75">Exclusive Offers</span>
                    </div>
                </div>
            </header>

            <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12">
                <div className="bg-white rounded-2xl shadow-xl w-full border border-gray-100 overflow-hidden flex flex-col md:flex-row">

                    {/* Visual Left Side */}
                    <div className="bg-red-50 p-10 md:w-5/12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-red-100 relative overflow-hidden">
                        <div className="absolute -bottom-12 -left-12 opacity-10 text-red-700">
                            <CreditCard size={200} />
                        </div>
                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-white shadow-sm text-red-600 rounded-2xl flex items-center justify-center mb-6 border border-red-100">
                                <Gift size={32} />
                            </div>
                            <h1 className="text-4xl font-extrabold text-slate-800 mb-4 leading-tight">Credit Card Offers</h1>
                            <p className="text-slate-600 leading-relaxed text-lg mb-4">
                                Supercharge your purchasing power with instant cashback multipliers and exclusive lifestyle privileges.
                            </p>
                            <div className="bg-white rounded-xl p-4 inline-block shadow-sm border border-red-50 w-full mb-3">
                                <span className="block text-xs uppercase font-bold text-slate-500 mb-1">Max Cashback limit</span>
                                <span className="text-3xl font-extrabold text-red-600">5% to 15%</span>
                            </div>
                        </div>
                    </div>

                    {/* Content Right Side */}
                    <div className="p-10 md:w-7/12 flex flex-col">
                        <h2 className="text-2xl font-bold text-slate-800 mb-6">Trending Card Deals</h2>

                        <div className="space-y-5 mb-10 flex-1">
                            <div className="flex items-start">
                                <CheckCircle2 size={24} className="text-emerald-500 mr-4 shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="font-bold text-slate-800">Flat 5% Utility Cashback Deals</h3>
                                    <p className="text-slate-500 text-sm mt-1">Get up to ₹500 back every month when paying your electricity, water, and gas bills directly via NeoBank.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <ShoppingBag size={24} className="text-red-500 mr-4 shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="font-bold text-slate-800">Massive Shopping Discounts</h3>
                                    <p className="text-slate-500 text-sm mt-1">Enjoy a guaranteed 10% instant discount on Amazon, Flipkart, and Myntra during premium sale events.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <CheckCircle2 size={24} className="text-emerald-500 mr-4 shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="font-bold text-slate-800">Bonus Reward Points</h3>
                                    <p className="text-slate-500 text-sm mt-1">Earn 5X reward points on all dining, grocery, and departmental store purchases on weekends.</p>
                                </div>
                            </div>
                        </div>

                        {/* Force Redirect CTA */}
                        <div className="border-t border-gray-100 pt-6 mt-auto">
                            <p className="text-sm text-slate-500 mb-4 font-medium italic">Login securely to view personalized card deals.</p>
                            <Link to="/login" className="w-full flex items-center justify-center space-x-2 bg-red-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-red-700 transition-colors group shadow-md hover:shadow-lg text-lg">
                                <span>Unlock Deals</span>
                                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CardOffers;
