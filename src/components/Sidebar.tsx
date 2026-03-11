import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, CreditCard, Send, FileText, Briefcase, Zap, PiggyBank } from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();

    const navItems = [
        { icon: Home, label: 'Overview', path: '/' },
        { icon: FileText, label: 'Accounts', path: '/accounts' },
        { icon: Send, label: 'Fund Transfer', path: '/transfer' },
        { icon: Zap, label: 'BillPay & Recharge', path: '/cards/pay-bill' },
        { icon: CreditCard, label: 'Cards', path: '/cards' },
        { icon: PiggyBank, label: 'Deposits', path: '/deposits' },
    ];

    return (
        <aside className="w-64 bg-[#F9FAFB] border-r border-gray-200 hidden md:flex flex-col flex-shrink-0 min-h-[calc(100vh-64px)]">
            <nav className="p-4 space-y-1 mt-2 flex-grow">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                    return (
                        <Link
                            key={item.label}
                            to={item.path}
                            className={`flex items-center space-x-3 px-4 py-3 min-w-[200px] rounded-lg transition-all duration-200 group ${isActive
                                ? 'bg-[#004C8F] text-white'
                                : 'text-slate-600 hover:bg-gray-100 hover:text-[#004C8F]'
                                }`}
                        >
                            <item.icon
                                size={20}
                                className={`${isActive ? "text-white" : "text-slate-500 group-hover:text-[#004C8F]"} transition-colors`}
                                strokeWidth={isActive ? 2 : 1.5}
                            />
                            <span className={`text-sm tracking-wide ${isActive ? 'font-medium' : 'font-normal'}`}>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Help block at the bottom */}
            <div className="m-4 bg-white p-4 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden">
                <h4 className="text-xs font-bold text-slate-800 mb-1">Need Help?</h4>
                <p className="text-[10px] text-slate-500 mb-3">Our support team is 24/7 available.</p>
                <button className="w-full bg-[#F4F7FB] text-[#004C8F] text-[10px] font-bold py-2 rounded shadow-sm border border-gray-100 hover:bg-[#E2E8F0] transition-colors">
                    Contact Support
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
