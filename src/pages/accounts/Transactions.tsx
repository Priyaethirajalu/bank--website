import React, { useState } from 'react';
import { Download, Filter, Search, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/format';

import { useBanking } from '../../context/BankingContext';

const Transactions = () => {
  const [filter, setFilter] = useState<'all' | 'credit' | 'debit'>('all');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('All');
  const [merchant, setMerchant] = useState('');

  const { transactions, searchQuery, setSearchQuery } = useBanking();

  const filteredTransactions = transactions.filter(tx => {
    const matchesType = filter === 'all' ? true : filter === 'credit' ? tx.type === 'CREDIT' : tx.type === 'DEBIT';
    const matchesGlobalSearch = tx.description.toLowerCase().includes(searchQuery.toLowerCase()) || tx.referenceId.toLowerCase().includes(searchQuery.toLowerCase());

    // Advanced Filters
    const dDate = new Date(tx.date);
    const matchesStartDate = startDate ? dDate >= new Date(startDate) : true;
    const matchesEndDate = endDate ? dDate <= new Date(endDate) : true;
    const matchesMinAmount = minAmount ? tx.amount >= parseFloat(minAmount) : true;
    const matchesMaxAmount = maxAmount ? tx.amount <= parseFloat(maxAmount) : true;
    const matchesMode = paymentMode !== 'All' ? tx.category.toLowerCase().includes(paymentMode.toLowerCase()) || tx.description.toLowerCase().includes(paymentMode.toLowerCase()) : true;
    const matchesMerchant = merchant ? tx.description.toLowerCase().includes(merchant.toLowerCase()) : true;

    return matchesType && matchesGlobalSearch && matchesStartDate && matchesEndDate && matchesMinAmount && matchesMaxAmount && matchesMode && matchesMerchant;
  });

  const clearFilters = () => {
    setStartDate('');
    setEndDate('');
    setMinAmount('');
    setMaxAmount('');
    setPaymentMode('All');
    setMerchant('');
    setSearchQuery('');
    setFilter('all');
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 w-full bg-[#F4F7FB] min-h-[calc(100vh-64px)]">

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-1">Account Statement</h1>
          <p className="text-slate-500 text-sm">View and download your latest transactions.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`flex items-center text-sm font-bold border px-4 py-2 rounded shadow-sm transition-colors ${showAdvanced ? 'bg-[#004C8F] text-white border-[#004C8F]' : 'bg-white text-slate-600 border-gray-200 hover:bg-gray-50'}`}
          >
            <Filter size={16} className="mr-2" /> Advanced Filter
          </button>
          <Link to="/accounts/statements" className="flex items-center text-sm font-bold text-[#004C8F] bg-white border border-gray-200 px-4 py-2 rounded shadow-sm hover:bg-gray-50 transition-colors">
            <Download size={16} className="mr-2" /> Download Statement
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

        {/* Controls Bar */}
        <div className="p-5 border-b border-gray-100/60 flex flex-col md:flex-row justify-between items-center gap-4 bg-white">
          <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg w-full md:w-auto">
            {['all', 'credit', 'debit'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type as any)}
                className={`flex-1 md:flex-none px-6 py-2 rounded text-xs font-bold capitalize transition-colors ${filter === type ? 'bg-white text-[#004C8F] shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by description or ref..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#004C8F] focus:border-[#004C8F] transition-all"
            />
          </div>
        </div>

        {/* Advanced Filters Panel */}
        {showAdvanced && (
          <div className="p-5 border-b border-gray-100 bg-slate-50/50">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Date Range</label>
                <div className="flex space-x-2">
                  <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-[#004C8F]" />
                  <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-[#004C8F]" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Amount Range (₹)</label>
                <div className="flex space-x-2">
                  <input type="number" placeholder="Min" value={minAmount} onChange={(e) => setMinAmount(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-[#004C8F]" />
                  <input type="number" placeholder="Max" value={maxAmount} onChange={(e) => setMaxAmount(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-[#004C8F]" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Payment Mode</label>
                <select value={paymentMode} onChange={(e) => setPaymentMode(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-[#004C8F]">
                  <option value="All">All Modes</option>
                  <option value="UPI">UPI</option>
                  <option value="NEFT">NEFT</option>
                  <option value="IMPS">IMPS</option>
                  <option value="ATM">ATM</option>
                  <option value="Card">Card</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Merchant / Description</label>
                <input type="text" placeholder="e.g. Amazon" value={merchant} onChange={(e) => setMerchant(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-[#004C8F]" />
              </div>
            </div>
            <div className="mt-4 flex justify-end space-x-3">
              <button onClick={clearFilters} className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors">Clear All</button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8FAFC] text-slate-500 font-semibold text-[11px] uppercase tracking-wider border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 whitespace-nowrap">Date</th>
                <th className="px-6 py-4">Narration</th>
                <th className="px-6 py-4 min-w-[150px]">Reference ID</th>
                <th className="px-6 py-4 text-right">Debit</th>
                <th className="px-6 py-4 text-right">Credit</th>
                <th className="px-6 py-4 text-right">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                    No recent transactions found.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4.5 text-slate-500 text-xs font-medium whitespace-nowrap">
                      {new Date(tx.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4.5">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mr-3 transition-transform group-hover:scale-110 ${tx.type === 'CREDIT' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-600'}`}>
                          {tx.type === 'CREDIT' ? <ArrowDownLeft size={14} strokeWidth={2.5} /> : <ArrowUpRight size={14} strokeWidth={2.5} />}
                        </div>
                        <span className="text-slate-700 font-semibold text-sm truncate max-w-[200px]">{tx.description}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4.5 text-slate-400 font-mono text-xs">{tx.referenceId}</td>
                    <td className="px-6 py-4.5 text-right font-bold text-slate-800 whitespace-nowrap">
                      {tx.type === 'DEBIT' ? formatCurrency(tx.amount) : '-'}
                    </td>
                    <td className="px-6 py-4.5 text-right font-bold text-emerald-600 whitespace-nowrap">
                      {tx.type === 'CREDIT' ? `+${formatCurrency(tx.amount)}` : '-'}
                    </td>
                    <td className="px-6 py-4.5 text-right font-bold text-[#004C8F] whitespace-nowrap">
                      {formatCurrency(tx.balanceAfter)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-50 bg-[#F8FAFC]/50 flex justify-between items-center text-xs text-slate-500 font-medium">
          <span>Showing {filteredTransactions.length} transaction(s)</span>
          <div className="flex space-x-2">
            <button className="px-3 py-1 bg-white border border-gray-200 rounded shadow-sm hover:bg-gray-50 transition-colors disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1 bg-white border border-gray-200 rounded shadow-sm hover:bg-gray-50 transition-colors disabled:opacity-50" disabled>Next</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Transactions;
