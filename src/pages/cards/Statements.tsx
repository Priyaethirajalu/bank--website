import React from 'react';
import { Download, Calendar, FileText, CreditCard } from 'lucide-react';

const CardStatements = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden p-6">
            <div className="max-w-3xl">
                <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                    <FileText className="mr-2 text-[#004C8F]" />
                    Download Card Statements
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Select Card</label>
                        <div className="relative">
                            <CreditCard size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                            <select className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-gray-200 rounded-lg text-slate-800 font-semibold focus:outline-none focus:border-[#004C8F] cursor-pointer appearance-none">
                                <option>Platinum Visa - XXXX 4921</option>
                                <option>Rewards Mastercard - XXXX 5581</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Statement Month</label>
                        <select className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-lg text-slate-800 font-semibold focus:outline-none focus:border-[#004C8F] cursor-pointer">
                            <option>May 2023</option>
                            <option>April 2023</option>
                            <option>March 2023</option>
                            <option>February 2023</option>
                            <option>Older Statements...</option>
                        </select>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button className="flex-1 flex justify-center items-center bg-[#004C8F] text-white font-bold py-3.5 rounded-lg shadow-md hover:bg-[#003A70] transition-colors">
                        <Download size={20} className="mr-2" /> Download PDF Statement
                    </button>
                    <button className="flex-1 flex justify-center items-center bg-white border-2 border-slate-200 text-slate-700 font-bold py-3.5 rounded-lg hover:bg-slate-50 transition-colors">
                        <Calendar size={20} className="mr-2 text-slate-500" /> Statement Settings
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CardStatements;
