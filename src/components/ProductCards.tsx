import React from 'react';
import { CreditCard, Landmark, PiggyBank, Briefcase, ShieldCheck, ArrowRight } from 'lucide-react';

const ProductCards = () => {
    const products = [
        {
            title: 'Credit Cards',
            description: 'Find a credit card that fits your lifestyle. Enjoy rewards, cashback, and exclusive lifestyle benefits.',
            icon: <CreditCard size={32} className="text-[#004C8F]" />,
            actionText: 'Apply Now'
        },
        {
            title: 'Personal Loans',
            description: 'Get instant funds with flexible EMIs. Minimal documentation and fast disbursal for all your needs.',
            icon: <Landmark size={32} className="text-[#004C8F]" />,
            actionText: 'Apply Now'
        },
        {
            title: 'Savings Accounts',
            description: 'Open a digital savings account instantly. Benefit from high-interest rates and zero maintenance charges.',
            icon: <PiggyBank size={32} className="text-[#004C8F]" />,
            actionText: 'Open Account'
        },
        {
            title: 'Investments',
            description: 'Grow your wealth with our expert-picked mutual funds, fixed deposits, and robust demat services.',
            icon: <Briefcase size={32} className="text-[#004C8F]" />,
            actionText: 'Invest Now'
        },
        {
            title: 'Insurance',
            description: 'Protect your family and assets with our comprehensive life, health, and auto insurance policies.',
            icon: <ShieldCheck size={32} className="text-[#004C8F]" />,
            actionText: 'Get Quote'
        }
    ];

    return (
        <div className="w-full bg-white py-16 lg:py-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-black text-[#004C8F] mb-4">Explore Our Products</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">
                        Discover a wide range of financial solutions crafted to meet your specific banking needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {products.map((product, index) => (
                        <div key={index} className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col h-full border-t-4 border-t-white hover:border-t-[#004C8F]">

                            <div className="mb-6">
                                <div className="w-16 h-16 bg-[#F4F7FB] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    {product.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-[#004C8F] transition-colors">{product.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    {product.description}
                                </p>
                            </div>

                            <div className="mt-auto pt-6 border-t border-gray-100">
                                <button className="flex items-center text-[#004C8F] font-bold text-sm tracking-wide uppercase hover:text-blue-800 transition-colors">
                                    {product.actionText} <ArrowRight size={16} className="ml-2" />
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Special "View All" Card */}
                    <div className="bg-[#004C8F] rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col justify-center items-center text-center cursor-pointer border-t-4 border-t-[#004C8F] hover:bg-blue-800">
                        <h3 className="text-2xl font-bold text-white mb-4">Want more?</h3>
                        <p className="text-blue-100 mb-8 max-w-[200px]">Browse our complete catalog of financial products.</p>
                        <button className="bg-white text-[#004C8F] px-6 py-3 rounded font-bold uppercase tracking-wide text-sm shadow-sm flex items-center group-hover:bg-gray-50 transition-colors">
                            View All Products <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductCards;
