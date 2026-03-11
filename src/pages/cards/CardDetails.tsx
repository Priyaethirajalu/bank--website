import React, { useState } from 'react';
import { CreditCard, Ban, FileText, Banknote, ShieldCheck, AlertTriangle, RefreshCw, Settings, Download, X, Loader2 } from 'lucide-react';
import { formatCurrency } from '../../utils/format';
import { useBanking } from '../../context/BankingContext';
import { Link } from 'react-router-dom';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const CardItem = ({
    id,
    type,
    number,
    expiry,
    limit,
    available,
    name,
    cardType,
    status,
    bgClass,
    onBlock,
    onReplace,
    onSettings,
    onDownload,
    isDownloading
}: any) => (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row mb-6 hover:shadow-md transition-shadow ${status === 'REPLACED' ? 'opacity-50 grayscale pointer-events-none' : ''}`}>
        {/* Visual Card Side */}
        <div className={`p-8 md:w-[350px] shrink-0 text-white relative ${bgClass} overflow-hidden`}>
            {/* Card Background Patterns */}
            <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute left-0 bottom-0 w-40 h-40 bg-black/10 rounded-full blur-2xl -ml-10 -mb-10"></div>

            <div className="relative z-10 flex flex-col h-full justify-between min-h-[160px]">
                <div className="flex justify-between items-start mb-8">
                    <span className="text-xl font-bold tracking-widest uppercase">{cardType}</span>
                    <CreditCard size={28} className="opacity-80" />
                </div>
                <div>
                    <p className="font-mono text-xl tracking-[0.2em] mb-4 opacity-90">{number}</p>
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-[10px] uppercase tracking-wider opacity-70 mb-0.5">Card Holder</p>
                            <p className="font-bold tracking-wide uppercase">{name}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] uppercase tracking-wider opacity-70 mb-0.5">Valid Thru</p>
                            <p className="font-bold">{expiry}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Details & Actions Side */}
        <div className="p-6 md:p-8 flex-1 flex flex-col justify-between bg-white relative">
            <div className="mb-6 pb-6 border-b border-gray-100 flex justify-between items-start">
                <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-1">{type}</h3>
                    {status === 'ACTIVE' ? (
                        <div className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded inline-flex uppercase tracking-wider border border-emerald-100">
                            <ShieldCheck size={14} className="mr-1" /> Active
                        </div>
                    ) : status === 'BLOCKED' ? (
                        <div className="flex items-center text-xs font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded inline-flex uppercase tracking-wider border border-red-100">
                            <AlertTriangle size={14} className="mr-1" /> Blocked
                        </div>
                    ) : (
                        <div className="flex items-center text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded inline-flex uppercase tracking-wider border border-slate-200">
                            <RefreshCw size={14} className="mr-1" /> Replaced
                        </div>
                    )}
                </div>
                {cardType === 'Credit' && (
                    <div className="text-right">
                        <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1 mt-1">Total Limit</p>
                        <p className="text-slate-800 font-bold">₹{limit.toLocaleString('en-IN')}</p>
                    </div>
                )}
            </div>

            {cardType === 'Credit' && (
                <div className="mb-8">
                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1">Available Credit</p>
                    <h3 className="text-3xl font-bold tracking-tight text-[#004C8F]">
                        {formatCurrency(available)}
                    </h3>
                    <div className="w-full bg-gray-100 rounded-full h-1.5 mt-3">
                        <div className="bg-[#004C8F] h-1.5 rounded-full" style={{ width: `${(available / limit) * 100}%` }}></div>
                    </div>
                </div>
            )}

            {cardType === 'Debit' && (
                <div className="mb-8">
                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1">Linked Account</p>
                    <h3 className="text-lg font-bold tracking-tight text-slate-800">
                        Savings ************890
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">Daily ATM Limit: ₹50,000</p>
                </div>
            )}

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
                <button
                    onClick={() => onBlock(id)}
                    disabled={status === 'BLOCKED'}
                    className={`flex flex-col items-center justify-center border py-3 rounded shadow-sm transition-all group ${status === 'BLOCKED' ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-red-50 hover:border-red-500 hover:text-red-600'}`}
                >
                    <Ban size={16} className="mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">{status === 'BLOCKED' ? 'Blocked' : 'Block'}</span>
                </button>
                <button
                    onClick={() => onReplace(id)}
                    className="flex flex-col items-center justify-center bg-slate-50 border border-slate-200 text-slate-600 py-3 rounded shadow-sm hover:bg-orange-50 hover:border-orange-500 hover:text-orange-600 transition-all group"
                >
                    <RefreshCw size={16} className="mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Replace</span>
                </button>
                <button
                    onClick={() => onSettings(id)}
                    className="flex flex-col items-center justify-center bg-slate-50 border border-slate-200 text-slate-600 py-3 rounded shadow-sm hover:bg-blue-50 hover:border-[#004C8F] hover:text-[#004C8F] transition-all group"
                >
                    <Settings size={16} className="mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Settings</span>
                </button>
                {cardType === 'Credit' && (
                    <button
                        onClick={() => onDownload(id)}
                        disabled={isDownloading === id}
                        className="flex flex-col items-center justify-center bg-slate-50 border border-slate-200 text-slate-600 py-3 rounded shadow-sm hover:bg-emerald-50 hover:border-emerald-600 hover:text-emerald-600 transition-all group disabled:opacity-50"
                    >
                        {isDownloading === id ? <Loader2 size={16} className="mb-1 animate-spin text-emerald-600" /> : <Download size={16} className="mb-1 group-hover:scale-110 transition-transform" />}
                        <span className="text-[10px] font-bold uppercase tracking-wider">{isDownloading === id ? 'Downloading' : 'Download Stmt'}</span>
                    </button>
                )}
            </div>
        </div>
    </div>
);

const Cards = () => {
    const { cards, updateCardStatus, replaceCard, updateCardSettings, transactions } = useBanking();
    const [settingsModal, setSettingsModal] = useState<{ isOpen: boolean, cardId: string | null }>({ isOpen: false, cardId: null });
    const [editSettings, setEditSettings] = useState({ email: false, sms: false, spendingLimit: 0 });
    const [downloadingId, setDownloadingId] = useState<string | null>(null);

    const handleBlock = (id: string) => {
        if (window.confirm("Are you sure you want to block this card? This action cannot be undone.")) {
            updateCardStatus(id, 'BLOCKED');
        }
    };

    const handleReplace = (id: string) => {
        if (window.confirm("Do you want to request a replacement for this card? The current card will be deactivated.")) {
            replaceCard(id);
            alert("Card replaced successfully. The new virtual card is available immediately.");
        }
    };

    const openSettings = (id: string) => {
        const card = cards.find(c => c.id === id);
        if (card && card.settings) {
            setEditSettings(card.settings);
            setSettingsModal({ isOpen: true, cardId: id });
        }
    };

    const saveSettings = () => {
        if (settingsModal.cardId) {
            updateCardSettings(settingsModal.cardId, editSettings);
            alert("Statement settings updated successfully.");
            setSettingsModal({ isOpen: false, cardId: null });
        }
    };

    const downloadCardStatement = (cardId: string) => {
        const card = cards.find(c => c.id === cardId);
        if (!card) return;

        setDownloadingId(cardId);

        setTimeout(() => {
            try {
                const doc = new jsPDF();
                const fileName = `credit-card-statement-${card.cardNumber.slice(-4)}.pdf`;

                // Header
                doc.setFillColor(0, 76, 143);
                doc.rect(0, 0, 210, 35, 'F');
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(20);
                doc.setTextColor(255, 255, 255);
                doc.text('NeoBank Digital Banking', 14, 18);
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(10);
                doc.text('Credit Card Statement', 14, 26);

                // Details
                doc.setTextColor(50, 50, 50);
                doc.setFontSize(11);
                doc.text([
                    `Card Holder Name: ${card.name}`,
                    `Card Number: XXXX XXXX XXXX ${card.cardNumber.slice(-4)}`,
                    `Billing Period: Last 30 Days`
                ], 14, 50);

                doc.text([
                    `Credit Limit: Rs. ${card.limit.toLocaleString('en-IN')}`,
                    `Outstanding Balance: Rs. ${(card.outstanding || 0).toLocaleString('en-IN')}`
                ], 120, 50);

                // Transactions
                const cardTxs = transactions.filter(t => t.category.toLowerCase().includes('credit card') || t.description.toLowerCase().includes('card')).slice(0, 20); // Dummy filtering

                doc.setFont('helvetica', 'bold');
                doc.text('Recent Transactions', 14, 75);

                const tableData = cardTxs.map(tx => [
                    new Date(tx.date).toLocaleDateString('en-GB'),
                    tx.description,
                    tx.referenceId,
                    `Rs. ${tx.amount.toLocaleString('en-IN')}`
                ]);

                if (tableData.length > 0) {
                    autoTable(doc, {
                        startY: 85,
                        head: [['Date', 'Merchant', 'Transaction ID', 'Amount']],
                        body: tableData,
                        theme: 'striped',
                        headStyles: { fillColor: [0, 76, 143] },
                        styles: { fontSize: 9 }
                    });
                } else {
                    doc.setFont('helvetica', 'italic');
                    doc.setFontSize(10);
                    doc.text('No transactions found in this billing cycle.', 14, 85);
                }

                doc.save(fileName);
            } catch (error) {
                console.error("Statement generation failed", error);
            } finally {
                setDownloadingId(null);
            }
        }, 800);
    };

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 w-full bg-[#F4F7FB] min-h-[calc(100vh-64px)]">

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 mb-1">Your Cards</h1>
                    <p className="text-slate-500 text-sm">Manage your Credit and Debit cards securely.</p>
                </div>
            </div>

            <div className="space-y-6">
                {cards.map(card => (
                    <CardItem
                        key={card.id}
                        id={card.id}
                        type={card.name}
                        cardType={card.type.charAt(0) + card.type.slice(1).toLowerCase()}
                        number={card.cardNumber}
                        expiry={card.expiryDate}
                        limit={card.limit}
                        available={card.type === 'CREDIT' ? (card.limit - (card.outstanding || 0)) : card.limit}
                        name={card.name}
                        status={card.status}
                        onBlock={handleBlock}
                        onReplace={handleReplace}
                        onSettings={openSettings}
                        onDownload={downloadCardStatement}
                        isDownloading={downloadingId}
                        bgClass={card.type === 'CREDIT' ? 'bg-gradient-to-br from-indigo-900 to-indigo-950' : 'bg-gradient-to-br from-[#004C8F] to-blue-900 border border-blue-800'}
                    />
                ))}
            </div>

            {/* Settings Modal */}
            {settingsModal.isOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="bg-[#004C8F] p-4 text-white flex justify-between items-center relative">
                            <h3 className="font-bold">Statement & Card Settings</h3>
                            <button onClick={() => setSettingsModal({ isOpen: false, cardId: null })} className="text-white hover:bg-white/20 p-1 rounded transition-colors"><X size={18} /></button>
                        </div>
                        <div className="p-6 space-y-5">
                            <label className="flex items-center space-x-3 cursor-pointer">
                                <input type="checkbox" checked={editSettings.email} onChange={e => setEditSettings({ ...editSettings, email: e.target.checked })} className="w-5 h-5 text-[#004C8F] rounded focus:ring-[#004C8F] border-gray-300" />
                                <span className="text-slate-700 font-semibold text-sm">Monthly Email Statement</span>
                            </label>
                            <label className="flex items-center space-x-3 cursor-pointer">
                                <input type="checkbox" checked={editSettings.sms} onChange={e => setEditSettings({ ...editSettings, sms: e.target.checked })} className="w-5 h-5 text-[#004C8F] rounded focus:ring-[#004C8F] border-gray-300" />
                                <span className="text-slate-700 font-semibold text-sm">SMS Transaction Alerts</span>
                            </label>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Per-Transaction Spending Limit (₹)</label>
                                <input type="number" value={editSettings.spendingLimit} onChange={e => setEditSettings({ ...editSettings, spendingLimit: parseInt(e.target.value) || 0 })} className="w-full px-4 py-2 bg-slate-50 border border-gray-200 rounded text-slate-800 font-semibold focus:outline-none focus:border-[#004C8F]" />
                            </div>
                        </div>
                        <div className="p-4 border-t border-gray-100 flex justify-end">
                            <button onClick={saveSettings} className="bg-[#004C8F] text-white px-5 py-2 rounded text-sm font-bold shadow-sm hover:bg-[#003A70] transition-colors">Save Settings</button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Cards;
