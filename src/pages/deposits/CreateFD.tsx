import React, { useState } from 'react';
import { Target, TrendingUp, ShieldCheck, Calculator } from 'lucide-react';
import { formatCurrency } from '../../utils/format';
import { useBanking } from '../../context/BankingContext';
import { useNavigate } from 'react-router-dom';

const CreateFD = () => {
    const { savingsBalance, openFD } = useBanking();
    const navigate = useNavigate();

    const [amount, setAmount] = useState('50000');
    const [tenure, setTenure] = useState('12');
    const [payoutOption, setPayoutOption] = useState('On Maturity');
    const [isProcessing, setIsProcessing] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    const interestRate = 7.25;

    const handleCreateFD = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus(null);

        const principal = parseFloat(amount);
        if (isNaN(principal) || principal < 10000) {
            setStatus({ type: 'error', message: 'Minimum deposit amount is ₹10,000.' });
            return;
        }

        if (principal > savingsBalance) {
            setStatus({ type: 'error', message: 'Insufficient balance in your Savings Account.' });
            return;
        }

        setIsProcessing(true);

        setTimeout(() => {
            openFD(principal, parseInt(tenure), interestRate);
            setStatus({ type: 'success', message: 'Fixed Deposit created successfully!' });
            setIsProcessing(false);

            setTimeout(() => {
                navigate('/deposits');
            }, 1000);
        }, 1500);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            <div className="lg:col-span-2 space-y-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-slate-800 flex items-center">
                            <Target className="mr-2 text-[#004C8F]" /> Open Fixed Deposit
                        </h2>
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">Up to 7.25% p.a.</span>
                    </div>

                    <div className="p-6">
                        {status && (
                            <div className={`mb-6 p-4 rounded-lg border flex items-center gap-3 ${status.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-red-50 border-red-100 text-red-800'}`}>
                                <p className="text-sm font-medium">{status.message}</p>
                            </div>
                        )}
                        <form onSubmit={handleCreateFD} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Deposit Amount</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 font-bold">₹</span>
                                    <input
                                        type="number"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="w-full pl-8 pr-4 py-3 bg-white border border-gray-300 rounded-lg text-slate-800 font-bold text-lg focus:outline-none focus:border-[#004C8F] focus:ring-1 focus:ring-[#004C8F] transition-all"
                                        min="10000"
                                    />
                                    <p className="text-xs text-slate-500 mt-2">Minimum deposit: ₹10,000</p>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Tenure (In Months)</label>
                                <input
                                    type="range"
                                    min="6"
                                    max="60"
                                    step="1"
                                    value={tenure}
                                    onChange={(e) => setTenure(e.target.value)}
                                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#004C8F]"
                                />
                                <div className="flex justify-between mt-2 text-xs font-bold text-slate-500">
                                    <span>6 Months</span>
                                    <span className="text-[#004C8F] text-base">{tenure} Months</span>
                                    <span>5 Years</span>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Interest Payout</label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {['Monthly', 'Quarterly', 'Half-Yearly', 'On Maturity'].map((freq) => (
                                        <div
                                            key={freq}
                                            onClick={() => setPayoutOption(freq)}
                                            className={`border p-3 rounded-lg text-center cursor-pointer transition-colors ${payoutOption === freq ? 'border-[#004C8F] bg-blue-50 text-[#004C8F] font-bold shadow-sm' : 'border-gray-200 bg-white text-slate-600 hover:bg-slate-50'}`}
                                        >
                                            <span className="text-xs">{freq}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Debit From Account</label>
                                <select disabled className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-lg text-slate-800 font-semibold focus:outline-none focus:border-[#004C8F] cursor-not-allowed appearance-none">
                                    <option>Savings Account - NEO1234567890 (Bal: {formatCurrency(savingsBalance)})</option>
                                </select>
                            </div>

                        </form>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <div className="bg-[#004C8F] rounded-xl shadow-md p-6 text-white">
                    <h3 className="font-bold flex items-center mb-6">
                        <Calculator size={18} className="mr-2" /> Maturity Summary
                    </h3>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center pb-4 border-b border-blue-800">
                            <span className="text-blue-200 text-sm">Principal Amount</span>
                            <span className="font-bold text-lg">{formatCurrency(Number(amount))}</span>
                        </div>
                        <div className="flex justify-between items-center pb-4 border-b border-blue-800">
                            <span className="text-blue-200 text-sm">Interest Rate</span>
                            <span className="font-bold text-lg text-emerald-400">7.25% p.a.</span>
                        </div>
                        <div className="flex justify-between items-center pb-4 border-b border-blue-800">
                            <span className="text-blue-200 text-sm">Total Interest</span>
                            <span className="font-bold text-lg">+ {formatCurrency(Math.floor(Number(amount) * 0.0725 * (Number(tenure) / 12)))}</span>
                        </div>
                        <div className="flex justify-between items-center pt-2 gap-4">
                            <div>
                                <p className="text-xs text-blue-200 font-bold uppercase tracking-wider mb-1">Maturity Value</p>
                                <span className="text-2xl font-bold">{formatCurrency(payoutOption === 'On Maturity' ? Number(amount) + Math.floor(Number(amount) * 0.0725 * (Number(tenure) / 12)) : Number(amount))}</span>
                            </div>
                            {payoutOption !== 'On Maturity' && (
                                <div className="text-right">
                                    <p className="text-xs text-blue-200 font-bold uppercase tracking-wider mb-1">{payoutOption} Payout</p>
                                    <span className="text-lg font-bold text-emerald-300">
                                        {formatCurrency(Math.floor(Math.floor(Number(amount) * 0.0725 * (Number(tenure) / 12)) / (payoutOption === 'Monthly' ? Number(tenure) : payoutOption === 'Quarterly' ? Number(tenure) / 3 : Number(tenure) / 6)))}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    <button
                        onClick={handleCreateFD}
                        disabled={isProcessing}
                        className="w-full mt-8 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg shadow transition-colors disabled:opacity-50"
                    >
                        {isProcessing ? 'Processing...' : 'Confirm & Open FD'}
                    </button>
                </div>

                <div className="bg-white p-6 justify-between flex flex-col items-center rounded-xl border border-gray-100 shadow-sm gap-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-[#004C8F] flex items-center justify-center shrink-0">
                        <ShieldCheck size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm mb-1 text-slate-800">DICGC Insured</h4>
                        <p className="text-xs text-slate-500">Your deposits up to ₹5 Lakhs are insured by DICGC (RBI).</p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default CreateFD;
