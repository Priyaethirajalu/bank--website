import React from 'react';
import { ArrowRight, Gift, Percent, Zap } from 'lucide-react';

const OfferBanners = () => {
    return (
        <div className="w-full bg-[#004C8F] py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="mb-10 text-center">
                    <h2 className="text-2xl md:text-4xl font-black text-white mb-4">Featured Deals</h2>
                    <p className="text-blue-100 max-w-2xl mx-auto text-lg">
                        Unlock exclusive benefits and massive savings with our hand-picked offers.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {/* Banner 1 */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-[#ED232A] to-red-800 rounded-2xl p-8 text-white shadow-lg group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
                        <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="relative z-10 flex flex-col h-full">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                                <Zap size={24} className="text-white" />
                            </div>
                            <div className="mb-8">
                                <div className="inline-block px-2.5 py-1 bg-white text-[#ED232A] text-[10px] font-extrabold uppercase tracking-widest rounded mb-3 shadow-sm">Limited Time</div>
                                <h3 className="text-2xl font-black mb-2 leading-tight">Instant Personal Loan</h3>
                                <p className="text-red-100 font-medium text-sm">Get funds in 10 seconds. Zero pre-closure charges after 12 EMIs.</p>
                            </div>
                            <button className="mt-auto self-start flex items-center bg-white text-[#ED232A] px-5 py-2.5 rounded text-sm font-bold shadow hover:bg-red-50 transition-colors uppercase tracking-wide">
                                Apply <ArrowRight size={16} className="ml-2" />
                            </button>
                        </div>
                    </div>

                    {/* Banner 2 */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-900 to-indigo-950 rounded-2xl p-8 text-white shadow-lg group cursor-pointer hover:-translate-y-1 transition-transform duration-300 lg:col-span-2">
                        <div className="absolute right-0 bottom-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
                        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between h-full gap-8">
                            <div className="md:w-1/2">
                                <div className="w-12 h-12 bg-indigo-500/30 rounded-xl flex items-center justify-center mb-6 border border-indigo-400/30">
                                    <Gift size={24} className="text-indigo-200" />
                                </div>
                                <div className="mb-4">
                                    <h3 className="text-3xl font-black mb-3 leading-tight text-white">Regalia Gold Credit Card</h3>
                                    <p className="text-indigo-200 font-medium text-base">Unmatched rewards on travel and dining. Complimentary lounge access worldwide.</p>
                                </div>
                            </div>

                            <div className="md:w-1/2 flex flex-col md:items-end">
                                <ul className="space-y-3 mb-8 w-full">
                                    <li className="flex items-center text-sm font-semibold text-indigo-100 bg-indigo-800/50 p-3 rounded-lg border border-indigo-700/50">
                                        <Percent size={16} className="text-indigo-300 mr-3 shrink-0" />
                                        5X Reward Points on leading brands
                                    </li>
                                    <li className="flex items-center text-sm font-semibold text-indigo-100 bg-indigo-800/50 p-3 rounded-lg border border-indigo-700/50">
                                        <span className="w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center mr-3 shrink-0">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                                        </span>
                                        Joining Fee Waiver conditionally
                                    </li>
                                </ul>
                                <button className="w-full md:w-auto flex items-center justify-center bg-indigo-500 text-white px-8 py-4 rounded-xl text-sm font-bold shadow-lg hover:bg-indigo-400 transition-colors uppercase tracking-wide border border-indigo-400 shadow-indigo-500/20">
                                    Know More <ArrowRight size={18} className="ml-2" />
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default OfferBanners;
