import React from 'react';
import { Users, UserPlus, Search, Edit2, Trash2 } from 'lucide-react';

const Beneficiaries = () => {
    const beneficiaries = [
        { id: 1, name: 'Rahul Sharma', bank: 'NeoBank', account: '**** 4512', type: 'Internal', ifsc: 'NEOB0000001' },
        { id: 2, name: 'Anita Desai', bank: 'State Bank of India', account: '**** 8841', type: 'NEFT', ifsc: 'SBIN0001234' },
        { id: 3, name: 'Priya Traders', bank: 'ICICI Bank', account: '**** 0921', type: 'IMPS', ifsc: 'ICIC0005678' },
    ];

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-xl font-bold text-slate-800 flex items-center">
                    <Users className="mr-2 text-[#004C8F]" />
                    Manage Beneficiaries
                </h2>

                <div className="flex gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                        <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search payees..."
                            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#004C8F] transition-all"
                        />
                    </div>
                    <button className="flex items-center text-sm font-bold text-white bg-[#004C8F] px-4 py-2.5 rounded shadow-sm hover:bg-[#003A70] transition-colors whitespace-nowrap">
                        <UserPlus size={16} className="mr-2" /> Add Payee
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-[#F8FAFC] text-slate-500 font-semibold text-[11px] uppercase tracking-wider border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4">Beneficiary Name</th>
                            <th className="px-6 py-4">Bank Details</th>
                            <th className="px-6 py-4">Type</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {beneficiaries.map((ben) => (
                            <tr key={ben.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-bold text-slate-800">
                                    {ben.name}
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-slate-700 font-semibold">{ben.bank}</p>
                                    <p className="text-xs text-slate-500 font-mono mt-0.5">{ben.account} | {ben.ifsc}</p>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${ben.type === 'Internal' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-600'}`}>
                                        {ben.type}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end space-x-2">
                                        <button className="p-2 text-slate-400 hover:text-[#004C8F] hover:bg-blue-50 rounded transition-colors">
                                            <Edit2 size={16} />
                                        </button>
                                        <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Beneficiaries;
