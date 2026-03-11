import React from 'react';
import { Landmark, FileCheck, Shield, ArrowRight } from 'lucide-react';

const AnnouncementSection = () => {
    const announcements = [
        {
            title: 'Financial Updates',
            description: 'Recent changes in repo rates and their impact on your recurring deposits and floating loans.',
            icon: <Landmark size={24} className="text-[#004C8F]" />,
            link: '#'
        },
        {
            title: 'Government Schemes',
            description: 'Explore benefits under the PM Svanidhi scheme and newly announced tax savings bonds.',
            icon: <FileCheck size={24} className="text-[#004C8F]" />,
            link: '#'
        },
        {
            title: 'Banking Regulations',
            description: 'Mandatory PAN-Aadhaar linkage deadline extended. Update your records to prevent account freezing.',
            icon: <Shield size={24} className="text-[#004C8F]" />,
            link: '#'
        }
    ];

    return (
        <div className="w-full bg-[#F9FAFB] py-16 border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="mb-10 lg:flex lg:justify-between lg:items-end">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">Official Government Announcements</h2>
                        <div className="w-16 h-1 bg-[#004C8F] mt-3 rounded-full"></div>
                    </div>
                    <button className="hidden lg:flex items-center text-[#004C8F] font-bold text-sm hover:text-blue-800 transition-colors">
                        View All Announcements <ArrowRight size={16} className="ml-1" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {announcements.map((item, index) => (
                        <div key={index} className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow group">
                            <div className="w-12 h-12 bg-[#F4F7FB] rounded-full flex items-center justify-center mb-5 border border-blue-50">
                                {item.icon}
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed mb-6">
                                {item.description}
                            </p>
                            <a href={item.link} className="inline-flex items-center text-[#004C8F] font-semibold text-sm group-hover:underline">
                                Learn More <ArrowRight size={14} className="ml-1 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                            </a>
                        </div>
                    ))}
                </div>

                <button className="mt-8 flex w-full justify-center lg:hidden items-center text-[#004C8F] font-bold text-sm hover:text-blue-800 transition-colors">
                    View All Announcements <ArrowRight size={16} className="ml-1" />
                </button>

            </div>
        </div>
    );
};

export default AnnouncementSection;
