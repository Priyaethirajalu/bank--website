import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const ActionRequiredCard = () => {
    return (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
            <div className="flex items-start mb-4">
                <div className="text-[#ED232A] shrink-0 mr-3 mt-1">
                    <AlertCircle size={22} />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800 text-sm mb-1 uppercase tracking-wide">Action Required: KYC Pending</h3>
                    <p className="text-[13px] text-slate-600 leading-relaxed">Complete your digital KYC verification to unlock higher transaction limits.</p>
                </div>
            </div>
            <Link to="/kyc" className="w-full flex justify-center items-center bg-[#F97316] hover:bg-[#EA580C] text-white px-5 py-2.5 rounded text-xs font-bold transition-all border border-[#EA580C]">
                Complete Now
            </Link>
        </div>
    );
};

export default ActionRequiredCard;
