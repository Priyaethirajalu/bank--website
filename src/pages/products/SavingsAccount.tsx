import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, PiggyBank, CheckCircle2, ChevronRight } from 'lucide-react';

const SavingsAccount = () => {
    return (
        <div className="min-h-screen bg-[#F4F7FB] flex flex-col font-sans">
            <header className="bg-[#004C8F] text-white p-6 shadow-md relative overflow-hidden">
                <div className="absolute right-0 top-0 w-1/3 h-full bg-blue-800 rounded-l-full blur-3xl opacity-30 transform translate-x-1/3"></div>
                <div className="max-w-5xl mx-auto relative z-10 flex items-center justify-between">
                    <Link to="/login" className="flex items-center text-blue-100 hover:text-white transition-colors font-semibold text-sm">
                        <ArrowLeft size={16} className="mr-2" /> Back to Core Banking
                    </Link>
                    <div className="text-right">
                        <span className="text-xs font-bold tracking-widest uppercase opacity-75">Personal Banking</span>
                    </div>
                </div>
            </header>

            <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12">
                <div className="bg-white rounded-2xl shadow-xl w-full border border-gray-100 overflow-hidden flex flex-col md:flex-row">

                    {/* Visual Left Side */}
                    <div className="bg-indigo-50 p-10 md:w-5/12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-indigo-100 relative overflow-hidden">
                        <div className="absolute -bottom-12 -left-12 opacity-10 text-indigo-700">
                            <PiggyBank size={200} />
                        </div>
                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-white shadow-sm text-[#004C8F] rounded-2xl flex items-center justify-center mb-6 border border-indigo-100">
                                <PiggyBank size={32} />
                            </div>
                            <h1 className="text-4xl font-extrabold text-[#004C8F] mb-4 leading-tight">Digital Savings Account</h1>
                            <p className="text-slate-600 leading-relaxed text-lg mb-4">
                                The zero-balance account that works as hard for your money as you do.
                            </p>
                            <div className="bg-white rounded-xl p-4 inline-block shadow-sm border border-indigo-50">
                                <span className="block text-xs uppercase font-bold text-slate-500 mb-1">Interest Rate</span>
                                <span className="text-3xl font-extrabold text-emerald-600">Up to 7.25%</span>
                                <span className="text-sm font-semibold text-slate-600 ml-1">p.a.</span>
                            </div>
                        </div>
                    </div>

                    {/* Content Right Side */}
                    <div className="p-10 md:w-7/12 flex flex-col">
                        <h2 className="text-2xl font-bold text-slate-800 mb-6">Key Benefits</h2>

                        <div className="space-y-5 mb-10 flex-1">
                            <div className="flex items-start">
                                <CheckCircle2 size={24} className="text-emerald-500 mr-4 shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="font-bold text-slate-800">Zero Balance Requirement</h3>
                                    <p className="text-slate-500 text-sm mt-1">No penalties for non-maintenance of minimum balance.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <CheckCircle2 size={24} className="text-emerald-500 mr-4 shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="font-bold text-slate-800">Free Platinum Virtual Debit Card</h3>
                                    <p className="text-slate-500 text-sm mt-1">Ready to use immediately for online purchases.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <CheckCircle2 size={24} className="text-emerald-500 mr-4 shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="font-bold text-slate-800">Video KYC Account Opening</h3>
                                    <p className="text-slate-500 text-sm mt-1">Open your account in 3 minutes from the comfort of your home.</p>
                                </div>
                            </div>
                        </div>

                        {/* Force Redirect CTA */}
                        <div className="border-t border-gray-100 pt-6 mt-auto">
                            <p className="text-sm text-slate-500 mb-4 font-medium italic">You must be logged in to apply for new accounts.</p>
                            <Link to="/login" className="w-full flex items-center justify-center space-x-2 bg-[#004C8F] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#003A70] transition-colors group shadow-md hover:shadow-lg text-lg">
                                <span>Apply Now</span>
                                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SavingsAccount;
