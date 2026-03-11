import React from 'react';
import { Target, Calendar, ArrowUpRight, Download, RefreshCw } from 'lucide-react';
import { formatCurrency } from '../../utils/format';

const FDDetails = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-6">

            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-slate-800 mb-1">Deposit Details</h2>
                    <p className="text-sm text-slate-500 font-mono">NEOFD98765432</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center text-sm font-bold text-slate-600 bg-white border border-gray-200 px-3 py-2 rounded shadow-sm hover:bg-gray-50 transition-colors">
                        <Download size={16} className="mr-2" /> Advice
                    </button>
                    <button className="flex items-center text-sm font-bold text-red-600 bg-red-50 border border-red-100 px-3 py-2 rounded shadow-sm hover:bg-red-100 transition-colors">
                        Break FD
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 relative">

                    <div className="space-y-6">
                        <div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Principal Amount</p>
                            <h3 className="text-3xl font-bold text-[#004C8F]">{formatCurrency(50000)}</h3>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <p className="text-xs text-slate-500 mb-1">Interest Rate</p>
                                <p className="font-bold text-slate-800 flex items-center">
                                    7.10% p.a. <ArrowUpRight size={14} className="ml-1 text-emerald-500" />
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 mb-1">Tenure</p>
                                <p className="font-bold text-slate-800">12 Months</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 mb-1">Booking Date</p>
                                <p className="font-bold text-slate-800">15 Jan 2023</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 mb-1">Maturity Date</p>
                                <p className="font-bold text-slate-800 flex items-center"><Calendar size={14} className="mr-1 text-slate-400" /> 15 Jan 2024</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-50 rounded-xl border border-gray-200 p-6 flex flex-col justify-center">
                        <div className="mb-6">
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Maturity Value</p>
                            <h3 className="text-4xl font-bold text-emerald-600 tracking-tight">{formatCurrency(53655)}</h3>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-gray-200">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-500">Interest Accrued</span>
                                <span className="font-bold text-slate-700">{formatCurrency(1200)}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-500">Maturity Instructions</span>
                                <span className="font-bold text-slate-700 flex items-center">Auto-Renew <RefreshCw size={12} className="ml-1 text-[#004C8F]" /></span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default FDDetails;
