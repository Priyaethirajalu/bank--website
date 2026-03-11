import React from 'react';
import { Smartphone, MonitorPlay, MessageSquare, ChevronRight } from 'lucide-react';

const AppPromotion = () => {
    return (
        <div className="w-full bg-[#004C8F] text-white overflow-hidden my-10 shadow-lg">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center justify-between min-h-[500px]">

                    {/* Left Side: Mockup (CSS representation for now) */}
                    <div className="w-full lg:w-1/2 flex justify-center lg:justify-start pt-12 lg:pt-0 relative">
                        <div className="relative w-64 h-[500px] bg-slate-900 rounded-[3rem] border-8 border-slate-800 shadow-2xl flex flex-col overflow-hidden translate-y-12 lg:translate-x-12">
                            {/* Notch */}
                            <div className="absolute top-0 inset-x-0 h-6 bg-slate-800 rounded-b-3xl w-1/2 mx-auto z-20"></div>
                            {/* App UI CSS representation */}
                            <div className="flex-1 bg-white relative">
                                <div className="bg-[#004C8F] h-40 rounded-b-3xl shadow-sm p-4 pt-8">
                                    <div className="w-24 h-4 bg-white/20 rounded mb-4"></div>
                                    <div className="w-32 h-6 bg-white/90 rounded mb-2"></div>
                                    <div className="w-48 h-10 bg-white/20 rounded"></div>
                                </div>
                                <div className="p-4 space-y-4 -mt-6 relative z-10">
                                    <div className="bg-white rounded-xl shadow-md p-3 border border-gray-100 h-24 flex items-center justify-between">
                                        <div className="w-12 h-12 rounded-full bg-blue-50"></div>
                                        <div className="flex-1 ml-3 space-y-2">
                                            <div className="w-20 h-3 bg-gray-200 rounded"></div>
                                            <div className="w-32 h-4 bg-gray-300 rounded"></div>
                                        </div>
                                    </div>
                                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 h-20 space-y-2">
                                        <div className="w-full h-3 bg-gray-100 rounded"></div>
                                        <div className="w-3/4 h-3 bg-gray-100 rounded"></div>
                                    </div>
                                    <div className="flex space-x-2">
                                        <div className="flex-1 h-32 bg-orange-50 rounded-xl border border-orange-100"></div>
                                        <div className="flex-1 h-32 bg-blue-50 rounded-xl border border-blue-100"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Content */}
                    <div className="w-full lg:w-1/2 py-16 lg:py-24 z-10 lg:pl-16">
                        <div className="inline-flex items-center px-3 py-1 bg-blue-800 text-blue-100 text-xs font-bold mb-6 rounded uppercase tracking-wider">
                            Digital Banking
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                            Secure and hassle-free banking on-the-go.
                        </h2>
                        <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-lg font-light leading-relaxed">
                            Experience industry-leading Digital Banking Solutions designed to make your life simpler and faster.
                        </p>

                        {/* Feature Buttons */}
                        <div className="flex flex-wrap gap-4 mb-12">
                            <button className="flex items-center bg-white/10 hover:bg-white/20 text-white px-5 py-3 rounded text-sm font-semibold transition-colors border border-white/20">
                                <Smartphone size={18} className="mr-2 opacity-80" />
                                NeoBank App
                            </button>
                            <button className="flex items-center bg-white/10 hover:bg-white/20 text-white px-5 py-3 rounded text-sm font-semibold transition-colors border border-white/20">
                                <MonitorPlay size={18} className="mr-2 opacity-80" />
                                NetBanking
                            </button>
                            <button className="flex items-center bg-white/10 hover:bg-white/20 text-white px-5 py-3 rounded text-sm font-semibold transition-colors border border-white/20">
                                <MessageSquare size={18} className="mr-2 opacity-80" />
                                ChatBanking
                            </button>
                            <button className="flex items-center text-blue-200 hover:text-white px-3 py-3 text-sm font-semibold transition-colors">
                                View More <ChevronRight size={16} className="ml-1" />
                            </button>
                        </div>

                        {/* App Store Badges (CSS representations) */}
                        <div className="flex items-center space-x-4 border-t border-white/20 pt-8">
                            <button className="flex items-center bg-black hover:bg-gray-900 border border-gray-800 text-white px-4 py-2.5 rounded-lg transition-colors min-w-[140px]">
                                <svg viewBox="0 0 384 512" className="w-6 h-6 mr-2 fill-current"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zM224 86.8c14.6-18 25.4-44.5 22.7-69.8-22.3 1-52.6 14.8-67.6 32-12.7 14.5-24.6 42.1-21.4 67.8 24.3 1.9 51.7-12.1 66.3-30z" /></svg>
                                <div className="flex flex-col items-start leading-none">
                                    <span className="text-[10px] font-medium opacity-80 mb-0.5">Download on the</span>
                                    <span className="text-sm font-semibold tracking-wide">App Store</span>
                                </div>
                            </button>
                            <button className="flex items-center bg-black hover:bg-gray-900 border border-gray-800 text-white px-4 py-2.5 rounded-lg transition-colors min-w-[140px]">
                                <svg viewBox="0 0 512 512" className="w-5 h-5 mr-3 fill-current"><path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" /></svg>
                                <div className="flex flex-col items-start leading-none">
                                    <span className="text-[10px] uppercase font-medium opacity-80 mb-0.5">Get it on</span>
                                    <span className="text-sm font-semibold tracking-wide">Google Play</span>
                                </div>
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppPromotion;
