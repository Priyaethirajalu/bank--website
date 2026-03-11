import React, { useState, useMemo } from 'react';
import { Download, Calendar, FileText, Loader2, FileSpreadsheet, ArrowUpRight, ArrowDownLeft, Filter } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatCurrency } from '../../utils/format';
import { useBanking } from '../../context/BankingContext';

const Statements = () => {
    const [isDownloading, setIsDownloading] = useState<'pdf' | 'csv' | null>(null);
    const [account, setAccount] = useState('Savings Account - NEO1234567890');
    const [period, setPeriod] = useState('Last 30 days');

    const { transactions } = useBanking();

    const filteredTransactions = useMemo(() => {
        // Here we could implement actual date filtering based on 'period'
        // For now, we return all or simulate the filter
        if (period === 'Last 30 days') {
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            return transactions.filter(t => new Date(t.date) >= thirtyDaysAgo);
        }
        return transactions;
    }, [period, transactions]);

    const getFormattedFileName = (ext: string) => {
        const dateObj = new Date();
        const month = dateObj.toLocaleString('default', { month: 'long' }).toLowerCase();
        const year = dateObj.getFullYear();
        return `account-statement-priya-${month}-${year}.${ext}`;
    };

    const downloadPDF = () => {
        setIsDownloading('pdf');

        try {
            const doc = new jsPDF();
            const fileName = getFormattedFileName('pdf');
            const dateStr = new Date().toLocaleDateString('en-GB');

            // --- 1. Header ---
            doc.setFillColor(0, 76, 143); // NeoBank Blue
            doc.rect(0, 0, 210, 35, 'F');

            doc.setFont('helvetica', 'bold');
            doc.setFontSize(20);
            doc.setTextColor(255, 255, 255);
            doc.text('NeoBank Digital Banking', 14, 18);

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(10);
            doc.text('Official Account Statement', 14, 26);

            doc.setFontSize(8);
            doc.setTextColor(230, 230, 230);
            doc.text([
                'Bank Address: NeoBank Financial Services, Mumbai, India',
                'Website: www.neobank.com',
                'Customer Care: 1800-000-000'
            ], 196, 15, { align: 'right' });

            // --- 2. Account Details ---
            doc.setTextColor(50, 50, 50);
            doc.setFontSize(14);
            doc.setFont('helvetica', 'bold');
            doc.text('Account Details', 14, 50);

            doc.setFontSize(11);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(100, 100, 100);

            const [accType, accNum] = account.split(' - ');

            doc.text([
                `Account Holder: Priya`,
                `Account Number: ${accNum}`,
                `Account Type: ${accType}`
            ], 14, 60);

            doc.text([
                `Branch: Digital Banking`,
                `Statement Period: ${period}`,
                `Generated On: ${dateStr}`
            ], 120, 60);

            // --- 3. Transaction Table ---
            const tableData = filteredTransactions.map(tx => {
                const isDebit = tx.type === 'DEBIT';
                const isCredit = tx.type === 'CREDIT';
                return [
                    new Date(tx.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
                    tx.description,
                    tx.referenceId,
                    isDebit ? `₹${tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '-',
                    isCredit ? `₹${tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '-',
                    `₹${tx.balanceAfter.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                ];
            });

            autoTable(doc, {
                startY: 85,
                head: [['Date', 'Description', 'Reference ID', 'Debit (₹)', 'Credit (₹)', 'Balance (₹)']],
                body: tableData,
                theme: 'striped',
                headStyles: {
                    fillColor: [0, 76, 143],
                    textColor: [255, 255, 255],
                    fontSize: 11,
                    fontStyle: 'bold'
                },
                bodyStyles: {
                    fontSize: 10,
                    textColor: [80, 80, 80]
                },
                columnStyles: {
                    3: { halign: 'right' },
                    4: { halign: 'right' },
                    5: { halign: 'right', fontStyle: 'bold' }
                },
                alternateRowStyles: { fillColor: [248, 250, 252] },
                margin: { top: 85 },
                styles: { cellPadding: 4, font: 'helvetica' }
            });

            // --- 4. Summary ---
            const finalY = (doc as any).lastAutoTable.finalY + 15;
            const totalDebit = filteredTransactions.filter(t => t.type === 'DEBIT').reduce((acc, tx) => acc + tx.amount, 0);
            const totalCredit = filteredTransactions.filter(t => t.type === 'CREDIT').reduce((acc, tx) => acc + tx.amount, 0);
            const closingBal = filteredTransactions.length > 0 ? filteredTransactions[0].balanceAfter : 0; // First item is most recent

            doc.setFillColor(248, 250, 252);
            doc.rect(110, finalY - 5, 86, 30, 'F');
            doc.setDrawColor(0, 76, 143);
            doc.setLineWidth(0.5);
            doc.line(110, finalY - 5, 196, finalY - 5);

            doc.setFontSize(11);
            doc.setTextColor(0, 76, 143);
            doc.setFont('helvetica', 'bold');
            doc.text('Summary', 115, finalY + 2);

            doc.setFontSize(10);
            doc.setTextColor(100);
            doc.setFont('helvetica', 'normal');
            doc.text('Total Debit:', 115, finalY + 10);
            doc.text('Total Credit:', 115, finalY + 17);
            doc.text('Closing Balance:', 115, finalY + 24);

            doc.setFont('helvetica', 'bold');
            doc.setTextColor(50);
            doc.text(`₹${totalDebit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, 191, finalY + 10, { align: 'right' });
            doc.text(`₹${totalCredit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, 191, finalY + 17, { align: 'right' });
            doc.text(`₹${closingBal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, 191, finalY + 24, { align: 'right' });

            // --- 5. Footer ---
            const pageHeight = doc.internal.pageSize.getHeight();
            doc.setFontSize(8);
            doc.setTextColor(150);
            doc.setFont('helvetica', 'italic');
            doc.text('This is a system generated statement and does not require signature.', 105, pageHeight - 15, { align: 'center' });

            doc.setFont('helvetica', 'normal');
            doc.text(`Page 1 of 1`, 105, pageHeight - 8, { align: 'center' });

            doc.save(fileName);
        } catch (error) {
            console.error('PDF generation error:', error);
        } finally {
            setTimeout(() => setIsDownloading(null), 1000);
        }
    };

    const downloadCSV = () => {
        setIsDownloading('csv');

        try {
            const fileName = getFormattedFileName('csv');
            const headers = ['Date', 'Description', 'Reference ID', 'Debit Amount', 'Credit Amount', 'Balance'];

            const rows = filteredTransactions.map(tx => [
                new Date(tx.date).toLocaleDateString('en-GB'),
                `"${tx.description}"`,
                tx.referenceId,
                tx.type === 'DEBIT' ? tx.amount.toFixed(2) : '',
                tx.type === 'CREDIT' ? tx.amount.toFixed(2) : '',
                tx.balanceAfter.toFixed(2)
            ]);

            const csvContent = [
                headers.join(','),
                ...rows.map(row => row.join(','))
            ].join('\n');

            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', fileName);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('CSV generation error:', error);
        } finally {
            setTimeout(() => setIsDownloading(null), 1000);
        }
    };

    return (
        <div className="bg-[#F4F7FB] min-h-[calc(100vh-160px)] p-4 sm:p-6">
            <div className="max-w-5xl mx-auto space-y-6">

                {/* Download Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-50 bg-[#004C8F] text-white">
                        <div className="flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-bold flex items-center">
                                    <FileText className="mr-3" />
                                    Download Center
                                </h2>
                                <p className="text-blue-100 text-xs mt-1">Official NeoBank Digital Statements</p>
                            </div>
                            <div className="bg-white/10 p-2 rounded-lg">
                                <Download size={20} />
                            </div>
                        </div>
                    </div>

                    <div className="p-6 sm:p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">Source Account</label>
                                <div className="relative group">
                                    <select
                                        value={account}
                                        onChange={(e) => setAccount(e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-[#004C8F]/20 focus:border-[#004C8F] appearance-none transition-all cursor-pointer"
                                    >
                                        <option>Savings Account - NEO1234567890</option>
                                        <option>Current Account - NEO8976543210</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-[#004C8F] transition-colors">
                                        <Calendar size={16} />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">Statement Period</label>
                                <div className="relative group">
                                    <select
                                        value={period}
                                        onChange={(e) => setPeriod(e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-[#004C8F]/20 focus:border-[#004C8F] appearance-none transition-all cursor-pointer"
                                    >
                                        <option>Last 30 days</option>
                                        <option>Last 3 months</option>
                                        <option>Last 6 months</option>
                                        <option>Financial Year 2023-24</option>
                                        <option>Custom range</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-[#004C8F] transition-colors">
                                        <Filter size={16} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                onClick={downloadPDF}
                                disabled={isDownloading !== null}
                                className="flex-1 flex justify-center items-center bg-[#004C8F] text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 active:scale-95 group"
                            >
                                {isDownloading === 'pdf' ? (
                                    <Loader2 className="animate-spin mr-2" />
                                ) : (
                                    <FileText size={20} className="mr-2 opacity-80 group-hover:opacity-100" />
                                )}
                                Download Statement (PDF)
                            </button>
                            <button
                                onClick={downloadCSV}
                                disabled={isDownloading !== null}
                                className="flex-1 flex justify-center items-center bg-white border-2 border-slate-200 text-slate-700 font-bold py-4 rounded-xl hover:border-[#004C8F] hover:text-[#004C8F] transition-all disabled:opacity-50 active:scale-95 group"
                            >
                                {isDownloading === 'csv' ? (
                                    <Loader2 className="animate-spin mr-2" />
                                ) : (
                                    <FileSpreadsheet size={20} className="mr-2 text-emerald-600" />
                                )}
                                Download CSV
                            </button>
                        </div>
                    </div>
                </div>

                {/* Preview Section */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-5 border-b border-gray-50 flex justify-between items-center bg-[#F8FAFC]">
                        <h3 className="font-bold text-slate-800 text-sm flex items-center uppercase tracking-wider">
                            <ArrowUpRight size={16} className="mr-2 text-[#004C8F]" />
                            Transaction Preview
                        </h3>
                        <div className="flex items-center space-x-2">
                            <div className="p-1 px-3 bg-[#004C8F]/10 text-[#004C8F] rounded-full flex items-center">
                                <span className="w-1.5 h-1.5 bg-[#004C8F] rounded-full mr-2 animate-pulse"></span>
                                <span className="text-[10px] font-black uppercase tracking-widest">{period}</span>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border-collapse">
                            <thead className="bg-slate-50/50 text-slate-500 font-bold text-[10px] uppercase tracking-widest border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4">Narration</th>
                                    <th className="px-6 py-4">Reference ID</th>
                                    <th className="px-6 py-4 text-right">Debit</th>
                                    <th className="px-6 py-4 text-right">Credit</th>
                                    <th className="px-6 py-4 text-right">Balance</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredTransactions.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                                            No transactions found for the selected period.
                                        </td>
                                    </tr>
                                ) : filteredTransactions.map((tx) => (
                                    <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-6 py-4.5 text-slate-500 text-xs font-semibold whitespace-nowrap">
                                            {new Date(tx.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                        </td>
                                        <td className="px-6 py-4.5">
                                            <div className="flex items-center">
                                                <div className={`w-8 h-8 rounded-xl flex items-center justify-center mr-3 transition-all group-hover:rotate-12 ${tx.type === 'CREDIT' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                                                    {tx.type === 'CREDIT' ? <ArrowDownLeft size={16} strokeWidth={2.5} /> : <ArrowUpRight size={16} strokeWidth={2.5} />}
                                                </div>
                                                <span className="text-slate-800 font-bold">{tx.description}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4.5 text-slate-400 font-mono text-[11px]">{tx.referenceId}</td>
                                        <td className="px-6 py-4.5 text-right font-bold text-slate-800">
                                            {tx.type === 'DEBIT' ? formatCurrency(tx.amount) : '–'}
                                        </td>
                                        <td className="px-6 py-4.5 text-right font-bold text-emerald-600">
                                            {tx.type === 'CREDIT' ? `+${formatCurrency(tx.amount)}` : '–'}
                                        </td>
                                        <td className="px-6 py-4.5 text-right font-bold text-[#004C8F]">
                                            {formatCurrency(tx.balanceAfter)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-6 bg-slate-50/30 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-end sm:items-center gap-4">
                        <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest italic">
                            * This is a live preview of the generated document
                        </div>
                        <div className="flex space-x-6">
                            <div className="text-right">
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Total Debit</p>
                                <p className="text-base font-bold text-slate-700">{formatCurrency(filteredTransactions.filter(t => t.type === 'DEBIT').reduce((acc, tx) => acc + tx.amount, 0))}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Total Credit</p>
                                <p className="text-base font-bold text-emerald-600">{formatCurrency(filteredTransactions.filter(t => t.type === 'CREDIT').reduce((acc, tx) => acc + tx.amount, 0))}</p>
                            </div>
                            <div className="text-right border-l border-slate-200 pl-6">
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Closing Bal</p>
                                <p className="text-base font-bold text-[#004C8F]">{filteredTransactions.length > 0 ? formatCurrency(filteredTransactions[0].balanceAfter) : '₹0'}</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Statements;
