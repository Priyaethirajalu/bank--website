import React from 'react';
import { Search, Bell, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useBanking } from '../context/BankingContext';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onLogout }: { onLogout: () => void }) => {
    const { user } = useAuth();
    const { setSearchQuery } = useBanking();
    const navigate = useNavigate();

    const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Inter' || e.key === 'Enter') {
            setSearchQuery(e.currentTarget.value);
            navigate('/accounts/transactions');
        }
    };

    return (
        <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
            <div className="mx-auto px-6 h-16 flex justify-between items-center w-full">
                {/* Left Side: Logo */}
                <div className="flex items-center space-x-3">
                    <div className="flex items-center shadow-sm rounded overflow-hidden">
                        <div className="w-10 h-8 bg-[#004C8F] flex items-center justify-center text-white font-bold text-[10px] tracking-wider">
                            NEO
                        </div>
                        <div className="w-10 h-8 bg-[#ED232A] flex items-center justify-center text-white font-bold text-[10px] tracking-wider">
                            BANK
                        </div>
                    </div>
                    <div className="hidden md:block h-5 w-px bg-gray-200 mx-2"></div>
                    <span className="hidden md:block text-[#004C8F] font-bold text-sm tracking-wide">NetBanking</span>
                </div>

                {/* Right Side: Search, Notifications, Profile */}
                <div className="flex items-center space-x-6">
                    <div className="hidden lg:flex items-center bg-[#F4F7FB] border border-gray-100 rounded-full px-4 py-2 transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100 w-80">
                        <Search size={16} className="text-gray-400 mr-2" />
                        <input
                            type="text"
                            placeholder="Search transactions, payees..."
                            className="bg-transparent border-none focus:outline-none text-xs w-full text-slate-700 placeholder-slate-400 font-medium"
                            onKeyDown={handleSearch}
                        />
                    </div>

                    <button className="p-2 text-slate-400 hover:text-[#004C8F] hover:bg-blue-50/50 rounded-full relative transition-colors">
                        <Bell size={20} />
                        <span className="absolute top-[6px] right-[6px] w-[9px] h-[9px] bg-[#ED232A] rounded-full border-2 border-white"></span>
                    </button>

                    <div className="flex items-center space-x-3 border-l border-gray-100 pl-6">
                        <div className="w-9 h-9 bg-blue-50 text-[#004C8F] rounded-full flex items-center justify-center text-sm font-bold shadow-sm">
                            <span className="uppercase">{user?.name?.charAt(0) || 'P'}</span>
                        </div>
                        <div className="flex-col items-start hidden md:flex">
                            <span className="text-sm font-bold text-slate-800">
                                {user?.name || 'Priya'}
                            </span>
                            <span className="text-[10px] text-emerald-600 font-bold tracking-wide uppercase flex items-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1"></div> Verified profile
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
