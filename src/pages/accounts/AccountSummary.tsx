import React, { useState } from 'react';
import { Landmark, ArrowRight, ShieldCheck, FileText, Copy, Target, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useBanking } from '../../context/BankingContext';

const AccountDetailCard = ({ title, balance, actNum, branch, type, icon: Icon, colorClass }: any) => (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-md transition-shadow relative overflow-hidden group border-t-4 border-t-${colorClass}`}>
        <div className="absolute right-0 top-0 w-32 h-32 bg-slate-50 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none group-hover:bg-slate-100 transition-colors"></div>

        <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-slate-50 text-${colorClass} border border-slate-100 shadow-sm`}>
                    <Icon size={24} />
                </div>
                <span className={`px-3 py-1 bg-slate-50 text-${colorClass} text-[10px] font-extrabold uppercase tracking-widest rounded shadow-sm border border-slate-100`}>Active</span>
            </div>

            <h3 className="text-xl font-bold text-slate-800 mb-1">{title}</h3>
            <p className="font-mono text-slate-500 text-sm tracking-widest mb-6 flex items-center">
                {actNum} <Copy size={12} className="ml-2 cursor-pointer hover:text-slate-800" />
            </p>

            <div className="mb-8">
                <p className="text-slate-500 text-[11px] font-bold uppercase tracking-wider mb-1">Available Balance</p>
                <h3 className={`text-4xl font-bold tracking-tight text-${colorClass}`}>
                    ₹{balance.toLocaleString('en-IN')}
                </h3>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100 mt-auto">
                <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Branch</p>
                    <p className="text-sm font-semibold text-slate-700 truncate">{branch}</p>
                </div>
                <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Account Type</p>
                    <p className="text-sm font-semibold text-slate-700 truncate">{type}</p>
                </div>
            </div>

            <div className="mt-8 flex gap-3">
                <Link to="/accounts/statements" className={`flex-1 text-center bg-${colorClass} text-white font-bold py-2.5 rounded text-xs shadow-sm hover:bg-slate-800 transition-colors uppercase tracking-wide`}>Statement</Link>
                <Link to="/transfer" className={`flex-1 text-center bg-white border border-${colorClass} text-${colorClass} font-bold py-2.5 rounded text-xs shadow-sm focus:bg-slate-50 transition-colors uppercase tracking-wide`}>Transfer</Link>
            </div>
        </div>
    </div>
);

const Accounts = () => {
    const { savingsBalance, fixedDeposits, transactions } = useBanking();
    const primaryFD = fixedDeposits.find(fd => fd.status === 'ACTIVE') || fixedDeposits[0];
    const [isDownloading, setIsDownloading] = useState(false);

    const downloadSummary = () => {
        setIsDownloading(true);
        setTimeout(() => {
            try {
                const doc = new jsPDF();
                const fileName = `account-summary-NEO1234567890.pdf`;

                // 1. Header
                doc.setFillColor(0, 76, 143);
                doc.rect(0, 0, 210, 35, 'F');
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(20);
                doc.setTextColor(255, 255, 255);
                doc.text('NeoBank Digital Banking', 14, 18);
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(10);
                doc.text('Account Summary Report', 14, 26);

                doc.setFontSize(8);
                doc.setTextColor(230, 230, 230);
                doc.text([
                    'Bank Address: NeoBank Financial Services, Mumbai, India',
                    'Website: www.neobank.com',
                    'Customer Care: 1800-000-000'
                ], 196, 15, { align: 'right' });

                // 2. Account Summary Details
                doc.setTextColor(50, 50, 50);
                doc.setFontSize(14);
                doc.setFont('helvetica', 'bold');
                doc.text('Account Details', 14, 50);

                doc.setFontSize(11);
                doc.setFont('helvetica', 'normal');
                doc.setTextColor(100, 100, 100);

                const savingsTx = transactions;
                const totalCredits = savingsTx.filter(t => t.type === 'CREDIT').reduce((acc, t) => acc + t.amount, 0);
                const totalDebits = savingsTx.filter(t => t.type === 'DEBIT').reduce((acc, t) => acc + t.amount, 0);
                const lastTxDate = savingsTx.length > 0 ? new Date(savingsTx[0].date).toLocaleDateString('en-GB') : 'N/A';

                doc.text([
                    `Account Holder: Priya`,
                    `Account Number: NEO1234567890`,
                    `Account Type: Savings Account`,
                    `Current Balance: ₹${savingsBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`
                ], 14, 60);

                doc.text([
                    `Last Transaction Date: ${lastTxDate}`,
                    `Total Credits: ₹${totalCredits.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
                    `Total Debits: ₹${totalDebits.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`
                ], 120, 60);

                // 3. Latest 10 Transactions
                doc.setTextColor(50, 50, 50);
                doc.setFontSize(14);
                doc.setFont('helvetica', 'bold');
                doc.text('Latest 10 Transactions', 14, 85);

                const latest10 = savingsTx.slice(0, 10);
                const tableData = latest10.map(tx => {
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

                if (tableData.length > 0) {
                    autoTable(doc, {
                        startY: 95,
                        head: [['Date', 'Description', 'Reference ID', 'Debit (₹)', 'Credit (₹)', 'Balance (₹)']],
                        body: tableData,
                        theme: 'striped',
                        headStyles: {
                            fillColor: [0, 76, 143],
                            textColor: [255, 255, 255],
                            fontSize: 10,
                            fontStyle: 'bold'
                        },
                        bodyStyles: {
                            fontSize: 9,
                            textColor: [80, 80, 80]
                        },
                        columnStyles: {
                            3: { halign: 'right' },
                            4: { halign: 'right' },
                            5: { halign: 'right', fontStyle: 'bold' }
                        },
                        alternateRowStyles: { fillColor: [248, 250, 252] },
                        styles: { cellPadding: 4, font: 'helvetica' }
                    });
                } else {
                    doc.setFontSize(10);
                    doc.setFont('helvetica', 'italic');
                    doc.text('No recent transactions found.', 14, 95);
                }

                // 4. Footer
                const pageHeight = doc.internal.pageSize.getHeight();
                doc.setFontSize(8);
                doc.setTextColor(150);
                doc.setFont('helvetica', 'italic');
                doc.text('This is a system generated statement and does not require signature.', 105, pageHeight - 15, { align: 'center' });

                doc.save(fileName);
            } catch (error) {
                console.error("Failed to generate PDF", error);
            } finally {
                setIsDownloading(false);
            }
        }, 800);
    };

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 w-full bg-[#F4F7FB] min-h-[calc(100vh-64px)]">

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 mb-1">Your Accounts</h1>
                    <p className="text-slate-500 text-sm">Manage and view all your associated NeoBank accounts.</p>
                </div>
                <button
                    onClick={downloadSummary}
                    disabled={isDownloading}
                    className="flex items-center text-sm font-bold text-[#004C8F] bg-white border border-gray-200 px-4 py-2 rounded shadow-sm hover:bg-gray-50 transition-colors disabled:opacity-70"
                >
                    {isDownloading ? <Loader2 size={16} className="mr-2 animate-spin" /> : <FileText size={16} className="mr-2" />}
                    {isDownloading ? 'Downloading...' : 'Download Summary'}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <AccountDetailCard
                    title="Savings Account"
                    balance={savingsBalance}
                    actNum="NEO1234567890"
                    branch="Mumbai Main Branch"
                    type="Regular Savings Valid"
                    icon={Landmark}
                    colorClass="[#004C8F]"
                />

                {primaryFD && (
                    <AccountDetailCard
                        title="Fixed Deposit"
                        balance={primaryFD.principal}
                        actNum={`NEOFD${primaryFD.id.replace('fd-', '')}`}
                        branch="Online Creation"
                        type={`Tax Saver FD - ${primaryFD.interestRate}%`}
                        icon={Target}
                        colorClass="emerald-600"
                    />
                )}
            </div>

            <div className="mt-8 bg-white p-6 justify-between flex flex-col md:flex-row items-center rounded-xl border border-gray-100 shadow-sm gap-6">
                <div className="flex items-center text-slate-700">
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-[#004C8F] flex items-center justify-center mr-4 shrink-0">
                        <ShieldCheck size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-base mb-1">Deposit Insurance</h4>
                        <p className="text-sm text-slate-500">Your deposits up to ₹5,00,000 are insured by DICGC.</p>
                    </div>
                </div>
                <button className="flex items-center text-[#004C8F] font-bold text-sm tracking-wide uppercase hover:underline whitespace-nowrap">
                    Know more <ArrowRight size={16} className="ml-1" />
                </button>
            </div>

        </div>
    );
};

export default Accounts;
