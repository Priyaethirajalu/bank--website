import React from 'react';
import { Home, Send, CreditCard, FileText } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const MobileBottomNav = () => {
    const location = useLocation();

    const navItems = [
        { icon: Home, label: 'Overview', path: '/' },
        { icon: Send, label: 'Transfer', path: '/transfer' },
        { icon: CreditCard, label: 'Cards', path: '/cards' },
        { icon: FileText, label: 'Accounts', path: '/accounts' },
    ];

    return (
        <nav className="md:hidden bg-white border-t border-gray-200 fixed bottom-0 w-full flex justify-center items-center py-2 pb-safe z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
            <div className="flex justify-around items-center w-full relative pb-2 pt-1">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex flex-col items-center p-2 relative z-10 transition-colors w-16 ${isActive ? 'text-blue-600' : 'text-slate-500 hover:text-blue-500'
                                }`}
                        >
                            <div className={`transition-transform duration-300 ${isActive ? '-translate-y-1' : ''}`}>
                                <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                            </div>
                            <span className={`text-[10px] tracking-wide mt-1 transition-all duration-300 ${isActive ? 'font-bold opacity-100' : 'font-medium opacity-80'}`}>{item.label}</span>

                            {isActive && (
                                <div className="absolute top-0 w-8 h-1 bg-blue-600 rounded-b-full shadow-[0_2px_4px_rgba(37,99,235,0.4)]"></div>
                            )}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};

export default MobileBottomNav;
