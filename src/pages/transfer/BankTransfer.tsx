import React, { useState } from 'react';
import { Send, Users, ShieldCheck, History, ArrowRight, UserPlus, X } from 'lucide-react';
import { formatCurrency } from '../../utils/format';
import { useBanking } from '../../context/BankingContext';

const Transfer = () => {
  const { savingsBalance, currentBalance, beneficiaries, addTransaction, addBeneficiary } = useBanking();

  const [fromAccount, setFromAccount] = useState('Savings Account - NEO1234567890');
  const [transferType, setTransferType] = useState('IMPS');
  const [amount, setAmount] = useState('');
  const [remarks, setRemarks] = useState('');
  const [selectedBen, setSelectedBen] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const [showAddPayee, setShowAddPayee] = useState(false);
  const [newPayee, setNewPayee] = useState({ name: '', accountNumber: '', confirmAccount: '', ifsc: '', bankName: '', nickname: '' });

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    // Validation
    if (!selectedBen) {
      setStatus({ type: 'error', message: 'Please select a beneficiary to continue.' });
      return;
    }

    const transferAmount = parseFloat(amount);
    if (isNaN(transferAmount) || transferAmount <= 0) {
      setStatus({ type: 'error', message: 'Please enter a valid amount greater than zero.' });
      return;
    }

    const availableBalance = fromAccount.includes('Savings') ? savingsBalance : currentBalance;
    if (transferAmount > availableBalance) {
      setStatus({ type: 'error', message: 'Insufficient balance in the selected account.' });
      return;
    }

    setIsProcessing(true);

    // Simulate transfer process
    setTimeout(() => {
      const selectedBenName = beneficiaries.find(b => b.id === selectedBen)?.name || 'Unknown';
      const refId = `TXN${Math.floor(Math.random() * 900000 + 100000)}`;

      addTransaction(
        fromAccount.includes('Savings') ? 'savings' : 'current',
        transferAmount,
        'DEBIT',
        `Fund Transfer - ${selectedBenName}`,
        'Transfer',
        refId
      );

      setStatus({
        type: 'success',
        message: `Successfully transferred ${formatCurrency(transferAmount)} to ${selectedBenName}. Reference ID: ${refId}`
      });
      setIsProcessing(false);
      setAmount('');
      setRemarks('');
      setSelectedBen(null);
    }, 2000);
  };

  const handleAddPayee = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    // Basic Validation
    if (newPayee.accountNumber !== newPayee.confirmAccount) {
      setStatus({ type: 'error', message: 'Account numbers do not match.' });
      return;
    }
    if (newPayee.accountNumber.length < 8) {
      setStatus({ type: 'error', message: 'Invalid Account Number.' });
      return;
    }
    const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
    if (!ifscRegex.test(newPayee.ifsc)) {
      setStatus({ type: 'error', message: 'Invalid IFSC Code format.' });
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      addBeneficiary({
        name: newPayee.name,
        accountNumber: newPayee.accountNumber,
        ifsc: newPayee.ifsc,
        bankName: newPayee.bankName,
        nickname: newPayee.nickname || newPayee.name.split(' ')[0]
      });
      setStatus({ type: 'success', message: 'Payee added successfully.' });
      setIsProcessing(false);
      setShowAddPayee(false);
      setNewPayee({ name: '', accountNumber: '', confirmAccount: '', ifsc: '', bankName: '', nickname: '' });
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 w-full bg-[#F4F7FB] min-h-[calc(100vh-64px)]">

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 mb-1">Fund Transfer</h1>
          <p className="text-slate-500 text-sm">Send money instantly to anyone, anywhere.</p>
        </div>
        <button className="flex items-center text-sm font-bold text-[#004C8F] bg-white border border-gray-200 px-4 py-2.5 rounded shadow-sm hover:bg-gray-50 transition-colors">
          <History size={16} className="mr-2" /> Recent Transfers
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Transfer Form */}
        <div className="lg:col-span-2">
          {status && (
            <div className={`mb-6 p-4 rounded-lg border flex items-center gap-3 ${status.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-red-50 border-red-100 text-red-800'}`}>
              <ShieldCheck size={20} className={status.type === 'success' ? 'text-emerald-500' : 'text-red-500'} />
              <p className="text-sm font-medium">{status.message}</p>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#004C8F] p-6 text-white pb-10">
              <h3 className="font-bold text-lg mb-1">Initiate a Transfer</h3>
              <p className="text-blue-100 text-sm">Transfer limits are determined by your selected beneficiary type.</p>
            </div>

            <div className="p-6 md:p-8 -mt-6 bg-white rounded-t-2xl">
              <form onSubmit={handleTransfer} className="space-y-6">

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">From Account</label>
                  <select
                    value={fromAccount}
                    onChange={(e) => setFromAccount(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-lg text-slate-800 font-semibold focus:outline-none focus:border-[#004C8F] focus:ring-1 focus:ring-[#004C8F] transition-all appearance-none cursor-pointer"
                  >
                    <option value="Savings Account - NEO1234567890">Savings Account - NEO1234567890 ({formatCurrency(savingsBalance)})</option>
                    <option value="Current Account - NEO8976543210">Current Account - NEO8976543210 ({formatCurrency(currentBalance)})</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Select Payee (To Account)</label>
                  <select
                    value={selectedBen || ''}
                    onChange={(e) => setSelectedBen(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-lg text-slate-800 font-semibold focus:outline-none focus:border-[#004C8F] focus:ring-1 focus:ring-[#004C8F] transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select a Payee</option>
                    {beneficiaries.map(ben => (
                      <option key={ben.id} value={ben.id}>{ben.nickname || ben.name} - {ben.bankName} (**** {ben.accountNumber.slice(-4)})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Transfer Type</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['IMPS', 'NEFT', 'RTGS'].map(type => (
                      <div
                        key={type}
                        onClick={() => setTransferType(type)}
                        className={`p-3 rounded-lg text-center cursor-pointer transition-all border ${transferType === type ? 'border-[#004C8F] bg-blue-50 text-[#004C8F]' : 'border-gray-200 bg-white text-slate-600 hover:bg-slate-50'}`}
                      >
                        <p className="font-bold text-sm">{type}</p>
                        <p className={`text-[10px] font-semibold mt-1 ${transferType === type ? 'text-[#004C8F]' : 'text-slate-400'}`}>
                          {type === 'IMPS' ? 'Instant, 24x7' : type === 'NEFT' ? 'Half-hourly' : 'Above ₹2 Lakhs'}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Amount</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 font-bold">₹</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      disabled={isProcessing}
                      className="w-full pl-8 pr-4 py-3 bg-white border border-gray-300 rounded-lg text-slate-800 font-bold text-lg focus:outline-none focus:border-[#004C8F] focus:ring-1 focus:ring-[#004C8F] transition-all disabled:bg-slate-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Remarks (Optional)</label>
                  <input
                    type="text"
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="E.g., Rent, Grocery"
                    className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#004C8F] focus:ring-1 focus:ring-[#004C8F] transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-[#004C8F] text-white font-bold text-lg py-3.5 rounded-lg shadow-md hover:bg-[#003A70] transition-colors flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    <><Send size={20} className="mr-2" /> Proceed to Pay</>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right Column: Beneficiaries or Add Payee */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 object-cover min-h-[400px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-800 flex items-center">
                {showAddPayee ? <UserPlus size={18} className="mr-2 text-[#004C8F]" /> : <Users size={18} className="mr-2 text-[#004C8F]" />}
                {showAddPayee ? 'Add New Payee' : 'Saved Beneficiaries'}
              </h3>
              <button
                onClick={() => setShowAddPayee(!showAddPayee)}
                className="text-xs font-bold text-[#004C8F] flex items-center hover:bg-blue-50 px-2 py-1 rounded transition-colors"
              >
                {showAddPayee ? <><X size={14} className="mr-1" /> Cancel</> : <><UserPlus size={14} className="mr-1" /> Add New</>}
              </button>
            </div>

            {showAddPayee ? (
              <form onSubmit={handleAddPayee} className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1">Payee Name</label>
                  <input type="text" required value={newPayee.name} onChange={e => setNewPayee({ ...newPayee, name: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-[#004C8F]" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1">Account Number</label>
                  <input type="password" required value={newPayee.accountNumber} onChange={e => setNewPayee({ ...newPayee, accountNumber: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-[#004C8F]" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1">Confirm Account</label>
                  <input type="text" required value={newPayee.confirmAccount} onChange={e => setNewPayee({ ...newPayee, confirmAccount: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-[#004C8F]" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1">IFSC Code</label>
                    <input type="text" required value={newPayee.ifsc} onChange={e => setNewPayee({ ...newPayee, ifsc: e.target.value.toUpperCase() })} placeholder="ABCD0123456" className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-[#004C8F]" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1">Bank Name</label>
                    <input type="text" required value={newPayee.bankName} onChange={e => setNewPayee({ ...newPayee, bankName: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-[#004C8F]" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1">Nickname (Optional)</label>
                  <input type="text" value={newPayee.nickname} onChange={e => setNewPayee({ ...newPayee, nickname: e.target.value })} className="w-full px-3 py-2 bg-slate-50 border border-gray-200 rounded text-sm focus:outline-none focus:border-[#004C8F]" />
                </div>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-slate-800 text-white font-bold text-sm py-3 rounded shadow hover:bg-slate-900 transition-colors mt-2 disabled:opacity-50"
                >
                  {isProcessing ? 'Saving...' : 'Save Payee'}
                </button>
              </form>
            ) : (
              <div className="space-y-3 animate-in fade-in slide-in-from-left-4 duration-300">
                {beneficiaries.map(ben => (
                  <div
                    key={ben.id}
                    onClick={() => setSelectedBen(ben.id)}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${selectedBen === ben.id ? 'border-[#004C8F] bg-blue-50/50 shadow-sm' : 'border-gray-100 hover:border-gray-300 bg-white'}`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <p className="font-bold text-slate-800 text-sm">{ben.nickname || ben.name}</p>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${ben.bankName.includes('HDFC') || ben.bankName.includes('Neo') ? 'bg-[#004C8F]/10 text-[#004C8F]' : 'bg-slate-100 text-slate-500'}`}>
                        {ben.bankName.includes('Neo') ? 'Internal' : 'External'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">{ben.bankName}</p>
                    <p className="text-xs font-mono text-slate-400 mt-1">
                      **** {ben.accountNumber.slice(-4)}
                    </p>
                  </div>
                ))}
                {beneficiaries.length === 0 && (
                  <div className="text-center py-8 text-slate-400 text-sm">
                    No saved beneficiaries.
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-[#E6F3FF] p-6 rounded-xl border border-blue-100 text-slate-700 flex items-start">
            <ShieldCheck size={28} className="text-[#004C8F] shrink-0 mr-4" />
            <div>
              <h4 className="font-bold text-sm mb-1 text-[#004C8F]">Secure Transfers</h4>
              <p className="text-xs leading-relaxed">All transactions are secured with 256-bit encryption and mandate 2-Factor Authentication (OTP).</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Transfer;
