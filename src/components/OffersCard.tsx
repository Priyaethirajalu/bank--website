import React from 'react';
import { CreditCard } from 'lucide-react';

const OffersCard = () => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden relative">
            <div className="p-6">
                <h3 className="font-bold text-[#004C8F] tracking-wide text-sm uppercase mb-4">Curated For You</h3>

                <div className="space-y-4">
                    <div className="relative overflow-hidden rounded border border-gray-200 p-4 bg-gray-50/50 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="inline-block px-2 py-0.5 rounded bg-[#ED232A]/10 text-[#ED232A] text-[10px] font-bold tracking-wider uppercase mb-2">Pre-approved</div>
                                <h4 className="font-bold text-slate-800 text-sm mb-1">Personal Loan</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">Instant disbursal up to <span className="font-semibold text-slate-800">₹5 Lakhs</span></p>
                            </div>
                        </div>
                        <button className="mt-4 w-full bg-[#004C8F] text-white text-xs font-bold py-2 rounded shadow-sm hover:bg-blue-800 transition-colors">
                            Apply Now
                        </button>
                    </div>

                    <div className="relative overflow-hidden rounded border border-gray-200 p-4 bg-gray-50/50 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm mb-1">Credit Card</h4>
                                <p className="text-xs text-slate-500 leading-relaxed font-semibold">Regalia Gold</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-gray-200">
                                <CreditCard size={14} className="text-[#004C8F]" />
                            </div>
                        </div>
                        <button className="mt-4 w-full bg-white border border-[#004C8F] text-[#004C8F] text-xs font-bold py-2 rounded shadow-sm hover:bg-blue-50 transition-colors">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OffersCard;
