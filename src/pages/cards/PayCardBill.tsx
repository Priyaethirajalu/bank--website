import React, { useState } from 'react';
import { Zap, Droplets, Smartphone, Wifi, Flame, MonitorPlay, CreditCard, Landmark, GraduationCap, Plane, Umbrella, Receipt, ArrowLeft } from 'lucide-react';

const categories = [
    { title: 'Electricity', icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { title: 'Water', icon: Droplets, color: 'text-blue-500', bg: 'bg-blue-50' },
    { title: 'Mobile Recharge', icon: Smartphone, color: 'text-purple-600', bg: 'bg-purple-50' },
    { title: 'Broadband', icon: Wifi, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Piped Gas', icon: Flame, color: 'text-orange-600', bg: 'bg-orange-50' },
    { title: 'DTH / Cable', icon: MonitorPlay, color: 'text-rose-600', bg: 'bg-rose-50' },
    { title: 'Credit Card', icon: CreditCard, color: 'text-slate-700', bg: 'bg-slate-100' },
    { title: 'Loan Repayment', icon: Landmark, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { title: 'Education Fees', icon: GraduationCap, color: 'text-sky-600', bg: 'bg-sky-50' },
    { title: 'Travel Cards', icon: Plane, color: 'text-cyan-600', bg: 'bg-cyan-50' },
    { title: 'Insurance', icon: Umbrella, color: 'text-teal-600', bg: 'bg-teal-50' },
    { title: 'Municipal Taxes', icon: Receipt, color: 'text-fuchsia-600', bg: 'bg-fuchsia-50' },
    { title: 'Municipal Taxes', icon: Receipt, color: 'text-fuchsia-600', bg: 'bg-fuchsia-50' },
];

import { useBanking } from '../../context/BankingContext';
import { formatCurrency } from '../../utils/format';

const BillPay = () => {
    const { cards, payCreditCardBill, savingsBalance, addTransaction } = useBanking();
    const activeCreditCard = cards.find(c => c.type === 'CREDIT' && c.outstanding && c.outstanding > 0);
    const [isProcessing, setIsProcessing] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<any>(null);

    // Generic form states
    const [billerParams, setBillerParams] = useState({ provider: '', identifier: '', amount: '' });

    const handlePayBill = () => {
        if (!activeCreditCard) return;

        const amountToPay = activeCreditCard.outstanding || 0;

        if (amountToPay > savingsBalance) {
            setStatus({ type: 'error', message: 'Insufficient balance in your Savings Account.' });
            return;
        }

        setIsProcessing(true);
        setStatus(null);

        setTimeout(() => {
            payCreditCardBill(activeCreditCard.id, amountToPay);
            setStatus({ type: 'success', message: `Successfully paid ₹${amountToPay.toLocaleString('en-IN')} towards your ${activeCreditCard.name} bill.` });
            setIsProcessing(false);
        }, 2000);
    };

    const handleGenericBillPay = (e: React.FormEvent) => {
        e.preventDefault();
        const amountToPay = parseFloat(billerParams.amount);

        if (isNaN(amountToPay) || amountToPay <= 0) {
            setStatus({ type: 'error', message: 'Please enter a valid amount.' });
            return;
        }
        if (amountToPay > savingsBalance) {
            setStatus({ type: 'error', message: 'Insufficient balance in your Savings Account.' });
            return;
        }

        setIsProcessing(true);
        setStatus(null);

        setTimeout(() => {
            const refId = `BILL${Math.floor(Math.random() * 900000 + 100000)}`;
            addTransaction(
                'savings',
                amountToPay,
                'DEBIT',
                `${selectedCategory.title} Bill - ${billerParams.provider}`,
                selectedCategory.title,
                refId
            );
            setStatus({ type: 'success', message: `Successfully paid ₹${amountToPay.toLocaleString('en-IN')} for ${selectedCategory.title}. Ref ID: ${refId}` });
            setIsProcessing(false);
            setSelectedCategory(null);
            setBillerParams({ provider: '', identifier: '', amount: '' });
        }, 1500);
    };

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 w-full bg-[#F4F7FB] min-h-[calc(100vh-64px)]">

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 mb-1">BillPay & Recharge</h1>
                    <p className="text-slate-500 text-sm">Pay your bills instantly through Bharat BillPay.</p>
                </div>
            </div>

            {status && (
                <div className={`mb-6 p-4 rounded-lg border flex items-center gap-3 ${status.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-red-50 border-red-100 text-red-800'}`}>
                    <p className="text-sm font-medium">{status.message}</p>
                </div>
            )}

            {/* Featured Pending Bill */}
            {activeCreditCard ? (
                <div className="w-full bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row justify-between md:items-center mb-8 gap-6 border-l-4 border-l-[#ED232A]">
                    <div className="flex items-center">
                        <div className="w-14 h-14 bg-red-50 text-[#ED232A] rounded-full flex items-center justify-center shrink-0 mr-5">
                            <CreditCard size={24} />
                        </div>
                        <div>
                            <div className="inline-flex px-2 py-0.5 bg-red-50 text-[#ED232A] border border-red-100 font-bold text-[10px] rounded uppercase tracking-wider mb-2">Pending Bill</div>
                            <h3 className="text-lg font-bold text-slate-800">{activeCreditCard.name}</h3>
                            <p className="text-sm text-slate-500 font-medium">Due Date: 18th Oct 2023</p>
                        </div>
                    </div>
                    <div className="flex flex-col md:items-end w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Due</p>
                        <h3 className="text-3xl font-bold tracking-tight text-[#004C8F] mb-4">{formatCurrency(activeCreditCard.outstanding || 0)}</h3>
                        <button
                            onClick={handlePayBill}
                            disabled={isProcessing}
                            className="w-full md:w-auto bg-[#ED232A] text-white px-8 py-3 rounded text-sm font-bold shadow-sm hover:bg-red-700 transition-colors uppercase tracking-wide disabled:opacity-50"
                        >
                            {isProcessing ? 'Processing...' : 'Pay Now'}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="w-full bg-white rounded-xl shadow-sm border border-gray-100 p-8 flex flex-col items-center justify-center mb-8 text-center text-slate-500">
                    <CreditCard size={48} className="mb-4 text-slate-300" />
                    <h3 className="text-lg font-bold text-slate-700 mb-1">No Pending Bills</h3>
                    <p className="text-sm">You have no outstanding credit card bills at the moment.</p>
                </div>
            )}

            {/* Specific Bill Form or Categories */}
            {selectedCategory ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8 animate-in fade-in slide-in-from-bottom-4">
                    <div className={`${selectedCategory.bg} p-6 border-b border-gray-100 flex items-center justify-between`}>
                        <div className="flex items-center">
                            <button onClick={() => setSelectedCategory(null)} className="mr-4 p-2 rounded-full hover:bg-white/50 transition-colors">
                                <ArrowLeft size={20} className={selectedCategory.color} />
                            </button>
                            <div className={`w-12 h-12 bg-white ${selectedCategory.color} rounded-full flex items-center justify-center mr-4 shadow-sm`}>
                                <selectedCategory.icon size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-800">{selectedCategory.title} Bill Payment</h3>
                                <p className="text-sm text-slate-500">Pay your {selectedCategory.title.toLowerCase()} instantly.</p>
                            </div>
                        </div>
                    </div>
                    <form onSubmit={handleGenericBillPay} className="p-6 md:p-8 space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {selectedCategory.title === 'Electricity' ? (
                                <>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">State</label>
                                        <select className="w-full px-3 py-2 border rounded-lg focus:border-[#004C8F] focus:outline-none">
                                            <option>Maharashtra</option>
                                            <option>Delhi</option>
                                            <option>Karnataka</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Electricity Board</label>
                                        <input required type="text" value={billerParams.provider} onChange={e => setBillerParams({ ...billerParams, provider: e.target.value })} placeholder="e.g. BEST, Tata Power" className="w-full px-3 py-2 border rounded-lg focus:border-[#004C8F] focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Consumer Number</label>
                                        <input required type="text" value={billerParams.identifier} onChange={e => setBillerParams({ ...billerParams, identifier: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:border-[#004C8F] focus:outline-none" />
                                    </div>
                                </>
                            ) : selectedCategory.title === 'Mobile Recharge' ? (
                                <>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Operator</label>
                                        <select value={billerParams.provider} onChange={e => setBillerParams({ ...billerParams, provider: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:border-[#004C8F] focus:outline-none">
                                            <option value="">Select Operator</option>
                                            <option value="Jio">Jio</option>
                                            <option value="Airtel">Airtel</option>
                                            <option value="Vi">Vi</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Mobile Number</label>
                                        <input required type="text" value={billerParams.identifier} onChange={e => setBillerParams({ ...billerParams, identifier: e.target.value })} maxLength={10} className="w-full px-3 py-2 border rounded-lg focus:border-[#004C8F] focus:outline-none" />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Provider / Biller</label>
                                        <input required type="text" value={billerParams.provider} onChange={e => setBillerParams({ ...billerParams, provider: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:border-[#004C8F] focus:outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Consumer / Account Number</label>
                                        <input required type="text" value={billerParams.identifier} onChange={e => setBillerParams({ ...billerParams, identifier: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:border-[#004C8F] focus:outline-none" />
                                    </div>
                                </>
                            )}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Amount (₹)</label>
                                <input required type="number" value={billerParams.amount} onChange={e => setBillerParams({ ...billerParams, amount: e.target.value })} placeholder="0.00" className="w-full px-3 py-2 border rounded-lg font-bold text-slate-800 focus:border-[#004C8F] focus:outline-none" />
                            </div>
                        </div>
                        <div className="pt-4 border-t border-gray-100">
                            <button
                                type="submit"
                                disabled={isProcessing}
                                className="bg-[#004C8F] text-white px-8 py-3 rounded text-sm font-bold shadow-sm hover:bg-[#003A70] transition-colors uppercase tracking-wide disabled:opacity-50"
                            >
                                {isProcessing ? 'Processing Payment...' : 'Pay Bill Securely'}
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                    <h3 className="font-bold text-slate-800 mb-6 pb-4 border-b border-gray-100">Payment Categories</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                        {categories.map((cat, index) => (
                            <div key={index} onClick={() => { if (cat.title !== 'Credit Card') setSelectedCategory(cat); }} className={`flex flex-col items-center group ${cat.title === 'Credit Card' ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
                                <div className={`w-16 h-16 ${cat.bg} ${cat.color} rounded-full flex items-center justify-center mb-3 shadow-sm border border-gray-100 ${cat.title !== 'Credit Card' && 'group-hover:scale-110'} transition-transform duration-300`}>
                                    <cat.icon size={28} strokeWidth={1.5} />
                                </div>
                                <span className="text-xs font-semibold text-slate-700 text-center group-hover:text-[#004C8F] transition-colors line-clamp-2 leading-tight">
                                    {cat.title}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Biller Info Banner */}
            <div className="mt-8 bg-[#004C8F] text-white p-6 rounded-xl shadow-md flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-10 -mt-20"></div>
                <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-2">Set up AutoPay</h3>
                    <p className="text-blue-100 text-sm max-w-lg">Never miss a due date again. Register your billers once and let NeoBank handle the monthly payments automatically.</p>
                </div>
                <button className="relative z-10 w-full md:w-auto bg-white text-[#004C8F] px-6 py-3 rounded text-sm font-bold shadow-sm hover:bg-blue-50 transition-colors uppercase tracking-wide whitespace-nowrap">
                    Register Biller
                </button>
            </div>

        </div>
    );
};

export default BillPay;
