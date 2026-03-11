import React from 'react';
import { ArrowLeftRight, Zap, CreditCard, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AccountSummaryProps {
    accountNumber: string;
    balance: number;
}

const AccountSummaryCard = ({ accountNumber, balance }: AccountSummaryProps) => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 md:p-8">
                <div className="flex flex-col mb-6 border-b border-gray-100 pb-6">
                    <div className="inline-flex items-center px-3 py-1 bg-[#F4F7FB] text-[#004C8F] text-xs font-bold mb-2 rounded self-start tracking-wide uppercase">
                        Savings Account
                    </div>
                    <p className="font-mono text-slate-500 text-sm tracking-widest">{accountNumber}</p>
                </div>

                <div className="mb-8">
                    <p className="text-slate-500 text-sm font-medium mb-1 uppercase tracking-wider text-[11px]">Total Available Balance</p>
                    <div className="flex items-baseline">
                        <h3 className="text-4xl font-bold text-[#004C8F] tracking-tight">
                            ₹10,000.00
                        </h3>
                    </div>
                </div>

                <div className="grid grid-cols-4 gap-4 pt-4">
                    <Link to="/transfer" className="group flex flex-col items-center">
                        <div className="w-12 h-12 bg-white text-[#004C8F] rounded-full border border-gray-200 flex items-center justify-center mb-2 hover:bg-[#F4F7FB] hover:border-[#004C8F] transition-all duration-200">
                            <ArrowLeftRight size={20} />
                        </div>
                        <span className="text-[11px] font-bold text-slate-600 group-hover:text-[#004C8F]">Transfer</span>
                    </Link>

                    <Link to="/deposits" className="group flex flex-col items-center">
                        <div className="w-12 h-12 bg-white text-[#004C8F] rounded-full border border-gray-200 flex items-center justify-center mb-2 hover:bg-[#F4F7FB] hover:border-[#004C8F] transition-all duration-200">
                            <Zap size={20} />
                        </div>
                        <span className="text-[11px] font-bold text-slate-600 group-hover:text-[#004C8F]">BillPay</span>
                    </Link>

                    <Link to="/cards" className="group flex flex-col items-center">
                        <div className="w-12 h-12 bg-white text-[#004C8F] rounded-full border border-gray-200 flex items-center justify-center mb-2 hover:bg-[#F4F7FB] hover:border-[#004C8F] transition-all duration-200">
                            <CreditCard size={20} />
                        </div>
                        <span className="text-[11px] font-bold text-slate-600 group-hover:text-[#004C8F]">Cards</span>
                    </Link>

                    <Link to="/transactions" className="group flex flex-col items-center">
                        <div className="w-12 h-12 bg-white text-[#004C8F] rounded-full border border-gray-200 flex items-center justify-center mb-2 hover:bg-[#F4F7FB] hover:border-[#004C8F] transition-all duration-200">
                            <FileText size={20} />
                        </div>
                        <span className="text-[11px] font-bold text-slate-600 group-hover:text-[#004C8F]">Statement</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AccountSummaryCard;
