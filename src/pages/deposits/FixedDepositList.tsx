import React from 'react';
import { Target, TrendingUp, PlusCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../../utils/format';
import { useBanking } from '../../context/BankingContext';
import { Link } from 'react-router-dom';

const Deposits = () => {
  const { fixedDeposits } = useBanking();

  const totalFdValue = fixedDeposits.reduce((acc, fd) => acc + fd.principal, 0);
  const totalInterestEarned = fixedDeposits.reduce((acc, fd) => acc + (fd.maturityAmount - fd.principal), 0);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 w-full bg-[#F4F7FB] min-h-[calc(100vh-64px)]">

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-1">Fixed Deposits</h1>
          <p className="text-slate-500 text-sm">Grow your wealth with assured returns.</p>
        </div>
        <Link to="/deposits/create" className="flex items-center text-sm font-bold text-white bg-[#004C8F] border border-[#004C8F] px-5 py-2.5 rounded shadow-sm hover:bg-[#003A70] transition-colors">
          <PlusCircle size={18} className="mr-2" /> Open New FD
        </Link>
      </div>

      {/* FD Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#004C8F]">
              <Target size={20} />
            </div>
          </div>
          <div>
            <p className="text-slate-500 text-[11px] font-bold uppercase tracking-wider mb-1">Total FD Value</p>
            <h3 className="text-3xl font-bold tracking-tight text-[#004C8F]">{formatCurrency(totalFdValue)}</h3>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
              <TrendingUp size={20} />
            </div>
          </div>
          <div>
            <p className="text-slate-500 text-[11px] font-bold uppercase tracking-wider mb-1">Expected Interest</p>
            <h3 className="text-3xl font-bold tracking-tight text-emerald-600">{formatCurrency(totalInterestEarned)}</h3>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#004C8F] to-blue-900 rounded-xl shadow-md border border-blue-800 p-6 flex flex-col justify-between text-white relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mb-10 group-hover:scale-150 transition-transform duration-700"></div>
          <div className="relative z-10">
            <h4 className="font-bold text-lg mb-2">Special FD Rates</h4>
            <p className="text-blue-100 text-sm leading-relaxed mb-6">Earn up to 7.25% p.a. on deposits of 15 months to 18 months.</p>
            <button className="flex items-center text-sm font-bold bg-white text-[#004C8F] px-4 py-2 rounded shadow-sm hover:bg-blue-50 transition-colors uppercase tracking-wide">
              View Rates <ArrowRight size={16} className="ml-2" />
            </button>
          </div>
        </div>
      </div>

      {/* Active Deposits Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100/60 bg-white">
          <h3 className="text-slate-800 font-bold text-base tracking-tight">Your Deposits</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8FAFC] text-slate-500 font-semibold text-[11px] uppercase tracking-wider border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 whitespace-nowrap">Deposit ID</th>
                <th className="px-6 py-4 text-right">Principal Amount</th>
                <th className="px-6 py-4 text-center">Interest Rate</th>
                <th className="px-6 py-4">Maturity Date</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {fixedDeposits.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    No active fixed deposits found. Open a new FD to start earning assured returns.
                  </td>
                </tr>
              ) : fixedDeposits.map((fd) => (
                <tr key={fd.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4.5 text-[#004C8F] font-bold font-mono text-xs whitespace-nowrap cursor-pointer hover:underline">
                    {fd.id.replace('fd-', 'FD').toUpperCase()}
                  </td>
                  <td className="px-6 py-4.5 text-right font-bold text-slate-800 whitespace-nowrap">
                    {formatCurrency(fd.principal)}
                  </td>
                  <td className="px-6 py-4.5 text-center text-slate-600 font-bold whitespace-nowrap">
                    {fd.interestRate.toFixed(2)}%
                  </td>
                  <td className="px-6 py-4.5 text-slate-500 text-sm font-medium whitespace-nowrap">
                    {new Date(fd.maturityDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-4.5">
                    <span className={`inline-flex px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider shadow-sm border ${fd.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}>
                      {fd.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 justify-between flex flex-col md:flex-row items-center rounded-xl border border-gray-100 shadow-sm gap-6">
        <div className="flex items-center text-slate-700">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-[#004C8F] flex items-center justify-center mr-4 shrink-0 shadow-sm border border-blue-100">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h4 className="font-bold text-base mb-1">Premature Withdrawal Available</h4>
            <p className="text-sm text-slate-500">Need funds urgently? Liquidate your FDs instantly online with minimal penalty.</p>
          </div>
        </div>
        <button className="flex items-center bg-white border border-[#004C8F] text-[#004C8F] font-bold text-sm tracking-wide px-4 py-2 rounded hover:bg-blue-50 whitespace-nowrap transition-colors shadow-sm">
          Liquidate FD
        </button>
      </div>

    </div>
  );
};

export default Deposits;
