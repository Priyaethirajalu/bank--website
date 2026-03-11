import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface Tab {
    name: string;
    path: string;
}

interface ModuleLayoutProps {
    title: string;
    description: string;
    tabs: Tab[];
}

const ModuleLayout: React.FC<ModuleLayoutProps> = ({ title, description, tabs }) => {
    const location = useLocation();

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 w-full bg-[#F4F7FB] min-h-[calc(100vh-64px)]">
            <div className="mb-6 flex items-center gap-3">
                <button
                    onClick={() => window.location.href = '/login'}
                    className="w-9 h-9 shrink-0 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors cursor-pointer border-none"
                    aria-label="Back to Login"
                >
                    <ArrowLeft size={18} className="text-slate-600" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 mb-1 leading-tight">{title}</h1>
                    <p className="text-slate-500 text-sm">{description}</p>
                </div>
            </div>

            <div className="mb-8 border-b border-gray-200">
                <nav className="-mb-px flex space-x-8 overflow-x-auto" aria-label="Tabs">
                    {tabs.map((tab) => {
                        // Check if active: exact match, or if it's the index route behavior we want
                        // For example, if current path is exactly the tab path or starts with tab path + '/'
                        // A more simple robust check is to see if the current pathname ends with the tab path
                        // For nested routes, react-router NavLink handles active state automatically, 
                        // but we use our own custom styling checking.

                        const isActive = location.pathname === tab.path || location.pathname.startsWith(`${tab.path}/`);

                        return (
                            <NavLink
                                key={tab.name}
                                to={tab.path}
                                className={({ isActive }) =>
                                    `whitespace-nowrap pb-4 px-1 border-b-2 font-bold text-sm transition-colors ${isActive
                                        ? 'border-[#004C8F] text-[#004C8F]'
                                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-gray-300'
                                    }`
                                }
                                // Use end to ensure exact matching for active styling if it's an index-like route
                                end={tab.path.split('/').length > 2 ? false : true}
                            >
                                {tab.name}
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            <div className="mt-6">
                <Outlet />
            </div>
        </div>
    );
};

export default ModuleLayout;
