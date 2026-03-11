import React, { useState } from 'react';
import { QrCode, Send, ShieldCheck } from 'lucide-react';
import { useBanking } from '../../context/BankingContext';

const UPITransfer = () => {
    const { savingsBalance, addTransaction } = useBanking();
    const [upiId, setUpiId] = useState('');
    const [amount, setAmount] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    const handleUPIPayment = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus(null);

        // Validation
        if (!upiId.trim() || !upiId.includes('@')) {
            setStatus({ type: 'error', message: 'Please enter a valid UPI ID (e.g. user@bank).' });
            return;
        }

        const payAmount = parseFloat(amount);
        if (isNaN(payAmount) || payAmount <= 0) {
            setStatus({ type: 'error', message: 'Please enter a valid amount greater than zero.' });
            return;
        }

        if (payAmount > savingsBalance) {
            setStatus({ type: 'error', message: 'Insufficient balance in your Savings Account.' });
            return;
        }

        setIsProcessing(true);

        // Simulate UPI process
        setTimeout(() => {
            const refId = `UPI${Math.floor(Math.random() * 900000000 + 100000000)}`;

            addTransaction(
                'savings',
                payAmount,
                'DEBIT',
                `UPI Payment - ${upiId}`,
                'UPI Transfer',
                refId
            );

            setStatus({
                type: 'success',
                message: `UPI Payment of ₹${payAmount.toLocaleString('en-IN')} to ${upiId} was successful. Transaction ID: ${refId}`
            });
            setIsProcessing(false);
            setAmount('');
            setUpiId('');
        }, 2000);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-[#004C8F] p-6 text-white pb-8">
                    <h3 className="font-bold text-lg mb-1 flex items-center">
                        <QrCode className="mr-2" size={24} />
                        Pay via UPI
                    </h3>
                    <p className="text-blue-100 text-sm">Send money instantly using a UPI ID or Phone Number.</p>
                </div>

                <div className="p-6 md:p-8 -mt-4 bg-white rounded-t-2xl">
                    {status && (
                        <div className={`mb-6 p-4 rounded-lg border flex items-center gap-3 ${status.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-red-50 border-red-100 text-red-800'}`}>
                            <ShieldCheck size={20} className={status.type === 'success' ? 'text-emerald-500' : 'text-red-500'} />
                            <p className="text-sm font-medium">{status.message}</p>
                        </div>
                    )}

                    <form onSubmit={handleUPIPayment} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">VPA / UPI ID / Mobile Number</label>
                            <input
                                type="text"
                                value={upiId}
                                onChange={(e) => setUpiId(e.target.value)}
                                disabled={isProcessing}
                                placeholder="e.g. 9876543210@ybl or name@okicici"
                                className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#004C8F] focus:ring-1 focus:ring-[#004C8F] transition-all disabled:opacity-70"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Amount</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 font-bold">₹</span>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    disabled={isProcessing}
                                    placeholder="0.00"
                                    className="w-full pl-8 pr-4 py-3 bg-white border border-gray-300 rounded-lg text-slate-800 font-bold text-lg focus:outline-none focus:border-[#004C8F] focus:ring-1 focus:ring-[#004C8F] transition-all disabled:opacity-70"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isProcessing}
                            className="w-full bg-[#004C8F] text-white font-bold text-lg py-3.5 rounded-lg shadow-md hover:bg-[#003A70] transition-colors flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isProcessing ? (
                                <span className="flex items-center">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Processing...
                                </span>
                            ) : (
                                <><Send size={20} className="mr-2" /> Pay via UPI</>
                            )}
                        </button>
                    </form>
                </div>
            </div>

            <div className="space-y-6">
                <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 text-slate-700 flex items-start">
                    <ShieldCheck size={28} className="text-emerald-600 shrink-0 mr-4" />
                    <div>
                        <h4 className="font-bold text-sm mb-1 text-emerald-800">100% Secure Payments</h4>
                        <p className="text-xs text-emerald-700 leading-relaxed">Your UPI transactions are processed through the secure NPCI network. Never share your UPI PIN with anyone.</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <h4 className="font-bold text-sm mb-3">Recent UPI Contacts</h4>
                    <div className="flex space-x-4 overflow-x-auto pb-2">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex flex-col items-center flex-shrink-0 cursor-pointer group" onClick={() => !isProcessing && setUpiId(`user${i}@okaxis`)}>
                                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold mb-2 group-hover:bg-[#004C8F] group-hover:text-white transition-colors">
                                    A{i}
                                </div>
                                <span className="text-[10px] font-semibold text-slate-600">User {i}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UPITransfer;
