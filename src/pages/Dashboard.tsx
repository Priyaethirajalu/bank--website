import React from 'react';
import { ArrowLeft, ArrowLeftRight, Zap, Target, FileText, TrendingUp, Wallet, CreditCard as CardIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBanking } from '../context/BankingContext';

const AccountCard = ({ title, balance, icon: Icon, isDebt = false }: any) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#004C8F]">
                <Icon size={20} />
            </div>
        </div>
        <div>
            <p className="text-slate-500 text-[11px] font-bold uppercase tracking-wider mb-1">{title}</p>
            <h3 className={`text-2xl font-bold tracking-tight ${isDebt ? 'text-red-600' : 'text-[#004C8F]'}`}>
                ₹{balance.toLocaleString('en-IN')}
            </h3>
        </div>
    </div>
);

const Dashboard = () => {
    const { savingsBalance, currentBalance, creditOutstanding, transactions } = useBanking();
    const recentTransactions = transactions.slice(0, 3);

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 w-full bg-[#F4F7FB] min-h-[calc(100vh-64px)] space-y-8">

            {/* Greeting */}
            <div className="flex items-center gap-3">
                <button
                    onClick={() => window.location.href = '/login'}
                    className="w-9 h-9 shrink-0 rounded-full bg-slate-50 flex items-center justify-center hover:bg-blue-50 transition-colors cursor-pointer border-none group"
                    aria-label="Back to Login"
                >
                    <ArrowLeft size={18} className="text-slate-400 group-hover:text-[#004C8F]" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 leading-tight">Overview</h1>
                    <p className="text-slate-500 text-sm">Here's your financial summary for today.</p>
                </div>
            </div>

            {/* Account Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <AccountCard title="Savings Account" balance={savingsBalance} icon={Wallet} />
                <AccountCard title="Current Account" balance={currentBalance} icon={Wallet} />
                <AccountCard title="Credit Card Outstanding" balance={creditOutstanding} icon={CardIcon} isDebt={true} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column (Transactions + Quick Actions) */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Quick Actions */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-slate-800 mb-6 font-sm tracking-tight">Quick Actions</h3>
                        <div className="grid grid-cols-4 gap-4">
                            <Link to="/transfer" className="group flex flex-col items-center">
                                <div className="w-12 h-12 bg-[#F4F7FB] text-[#004C8F] rounded-full flex items-center justify-center mb-2 hover:bg-[#004C8F] hover:text-white transition-all duration-200">
                                    <ArrowLeftRight size={20} />
                                </div>
                                <span className="text-[11px] font-bold text-slate-600 group-hover:text-[#004C8F]">Transfer</span>
                            </Link>

                            <Link to="/cards/pay-bill" className="group flex flex-col items-center">
                                <div className="w-12 h-12 bg-[#F4F7FB] text-[#004C8F] rounded-full flex items-center justify-center mb-2 hover:bg-[#004C8F] hover:text-white transition-all duration-200">
                                    <Zap size={20} />
                                </div>
                                <span className="text-[11px] font-bold text-slate-600 group-hover:text-[#004C8F]">Pay Bills</span>
                            </Link>

                            <Link to="/deposits/create" className="group flex flex-col items-center">
                                <div className="w-12 h-12 bg-[#F4F7FB] text-[#004C8F] rounded-full flex items-center justify-center mb-2 hover:bg-[#004C8F] hover:text-white transition-all duration-200">
                                    <Target size={20} />
                                </div>
                                <span className="text-[11px] font-bold text-slate-600 group-hover:text-[#004C8F]">Open FD</span>
                            </Link>

                            <Link to="/accounts/statements" className="group flex flex-col items-center">
                                <div className="w-12 h-12 bg-[#F4F7FB] text-[#004C8F] rounded-full flex items-center justify-center mb-2 hover:bg-[#004C8F] hover:text-white transition-all duration-200">
                                    <FileText size={20} />
                                </div>
                                <span className="text-[11px] font-bold text-slate-600 group-hover:text-[#004C8F]">Statements</span>
                            </Link>
                        </div>
                    </div>

                    {/* Recent Transactions */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-slate-800">Recent Transactions</h3>
                            <Link to="/accounts/transactions" className="text-xs text-[#004C8F] font-bold hover:underline">View All</Link>
                        </div>
                        <table className="w-full text-sm text-left">
                            <thead className="bg-[#F8FAFC] text-slate-500 font-semibold text-[11px] uppercase tracking-wider">
                                <tr>
                                    <th className="px-6 py-4 border-b border-gray-100">Date</th>
                                    <th className="px-6 py-4 border-b border-gray-100">Description</th>
                                    <th className="px-6 py-4 text-right border-b border-gray-100">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {recentTransactions.map((tx) => (
                                    <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 text-slate-500 font-medium text-xs whitespace-nowrap">
                                            {new Date(tx.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                                        </td>
                                        <td className="px-6 py-4 text-slate-700 font-semibold">{tx.description}</td>
                                        <td className={`px-6 py-4 text-right font-bold whitespace-nowrap ${tx.type === 'CREDIT' ? 'text-emerald-600' : 'text-slate-800'}`}>
                                            {tx.type === 'CREDIT' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Right Column (Insights) */}
                <div className="space-y-8">

                    {/* Insights Chart (CSS based) */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-slate-800 tracking-tight">Financial Insights</h3>
                            <TrendingUp size={16} className="text-[#004C8F]" />
                        </div>

                        <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mb-4">Monthly Spending</p>

                        {/* Mock Bar Chart */}
                        <div className="flex items-end justify-between h-40 mb-4 space-x-2">
                            {/* Bars */}
                            {[40, 70, 45, 90, 60, 100].map((height, i) => (
                                <div key={i} className="w-full flex flex-col items-center group cursor-pointer">
                                    <div className="w-full bg-blue-50 rounded-t-sm relative group-hover:bg-blue-100 transition-colors">
                                        <div
                                            className="absolute bottom-0 w-full bg-[#004C8F] rounded-t-sm transition-all duration-500 group-hover:bg-blue-600"
                                            style={{ height: `${height}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-[10px] text-slate-400 mt-2 font-medium">{'Apr May Jun Jul Aug Sep'.split(' ')[i]}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Savings Progress */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-slate-800 tracking-tight mb-6">Savings Progress</h3>

                        <div className="mb-2 flex justify-between items-end">
                            <div>
                                <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mb-1">Emergency Fund</p>
                                <p className="font-bold text-slate-800">₹1,50,000</p>
                            </div>
                            <span className="text-sm font-bold text-[#004C8F]">75%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2.5 mb-6">
                            <div className="bg-[#004C8F] h-2.5 rounded-full" style={{ width: '75%' }}></div>
                        </div>

                        <div className="mb-2 flex justify-between items-end">
                            <div>
                                <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mb-1">New Car Default</p>
                                <p className="font-bold text-slate-800">₹80,000</p>
                            </div>
                            <span className="text-sm font-bold text-[#004C8F]">40%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2.5">
                            <div className="bg-[#004C8F] h-2.5 rounded-full" style={{ width: '40%' }}></div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Dashboard;
