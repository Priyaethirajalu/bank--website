import React from 'react';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/format';

interface Transaction {
    id: string | number;
    date: string;
    description: string;
    amount: number;
    type: 'credit' | 'debit';
}

interface TransactionsTableProps {
    transactions: Transaction[];
}

const TransactionsTable = ({ transactions }: TransactionsTableProps) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100/60 flex justify-between items-center bg-white">
                <h3 className="text-slate-800 font-bold text-base tracking-tight">Recent Transactions</h3>
                <span className="text-xs text-slate-400 font-medium">Last 30 Days</span>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-[#F8FAFC] text-slate-500 font-semibold text-xs uppercase tracking-wider border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Description</th>
                            <th className="px-6 py-4 text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {(!transactions || transactions.length === 0) ? (
                            <tr>
                                <td colSpan={3} className="px-6 py-12 text-center text-slate-400">
                                    <div className="flex flex-col items-center justify-center">
                                        <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                                            <ArrowUpRight size={20} className="text-slate-300" />
                                        </div>
                                        <p>No recent transactions</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            transactions.map((tx: Transaction) => (
                                <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4.5 text-slate-500 text-xs font-medium truncate max-w-[100px]">
                                        {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td className="px-6 py-4.5">
                                        <div className="flex items-center">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mr-3.5 transition-transform group-hover:scale-110 ${tx.type === 'credit' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-600'}`}>
                                                {tx.type === 'credit' ? <ArrowDownLeft size={14} strokeWidth={2.5} /> : <ArrowUpRight size={14} strokeWidth={2.5} />}
                                            </div>
                                            <span className="text-slate-700 font-semibold text-sm truncate max-w-[150px] sm:max-w-xs">{tx.description}</span>
                                        </div>
                                    </td>
                                    <td className={`px-6 py-4.5 text-right font-bold whitespace-nowrap tracking-tight ${tx.type === 'credit' ? 'text-emerald-600' : 'text-slate-800'}`}>
                                        {tx.type === 'credit' ? '+' : '-'}{formatCurrency(tx.amount)}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            <div className="p-4 border-t border-gray-50 text-center bg-[#F8FAFC]/50 hover:bg-[#F8FAFC] transition-colors cursor-pointer">
                <Link to="/transactions" className="text-blue-600 font-semibold text-sm hover:text-blue-700 transition-colors w-full block">
                    View All Transactions
                </Link>
            </div>
        </div>
    );
};

export default TransactionsTable;
