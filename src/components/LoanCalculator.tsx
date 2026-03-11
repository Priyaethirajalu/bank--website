import React, { useState, useEffect } from 'react';
import { formatCurrency } from '../utils/format';

const LoanCalculator = () => {
    const [loanType, setLoanType] = useState('Personal Loan');
    const [principal, setPrincipal] = useState(500000);
    const [tenureYears, setTenureYears] = useState(3);
    const [interestRate, setInterestRate] = useState(10.5);

    const [emi, setEmi] = useState(0);
    const [totalInterest, setTotalInterest] = useState(0);
    const [totalAmount, setTotalAmount] = useState(0);

    const loanTypes = ['Personal Loan', 'Home Loan', 'Loan Against Property', 'Car Loan', 'Tractor Loan'];

    useEffect(() => {
        // EMI Calculation Formula: P x R x (1+R)^N / [(1+R)^N-1]
        const p = principal;
        const r = interestRate / 12 / 100;
        const n = tenureYears * 12;

        if (p > 0 && r > 0 && n > 0) {
            const calculatedEmi = p * r * (Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            const totalAmt = calculatedEmi * n;
            const totalInt = totalAmt - p;

            setEmi(Math.round(calculatedEmi));
            setTotalInterest(Math.round(totalInt));
            setTotalAmount(Math.round(totalAmt));
        } else {
            setEmi(0);
            setTotalInterest(0);
            setTotalAmount(0);
        }
    }, [principal, tenureYears, interestRate]);

    return (
        <div className="w-full bg-white mb-10 border-y border-gray-200 shadow-sm py-12 md:py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#004C8F] mb-3 leading-tight">Simplify financial planning with the right tools</h2>
                    <p className="text-slate-500 font-medium">Flexible EMIs to address your needs</p>
                </div>

                {/* Tabs */}
                <div className="flex overflow-x-auto pb-4 mb-8 justify-start md:justify-center scrollbar-hide space-x-2 md:space-x-4 border-b border-gray-100">
                    {loanTypes.map((type) => (
                        <button
                            key={type}
                            onClick={() => setLoanType(type)}
                            className={`whitespace-nowrap pb-3 px-2 text-sm md:text-base font-semibold transition-all ${loanType === type
                                    ? 'text-[#004C8F] border-b-2 border-[#004C8F]'
                                    : 'text-slate-500 hover:text-[#004C8F]'
                                }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
                    {/* Left Side: Sliders */}
                    <div className="lg:col-span-3 space-y-8 bg-gray-50/50 p-6 md:p-8 rounded-xl border border-gray-100">

                        {/* Principal Amount */}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <label className="text-sm font-semibold text-slate-700">Loan Amount</label>
                                <div className="bg-white border border-gray-200 px-4 py-1.5 rounded text-[#004C8F] font-bold text-lg min-w-[120px] text-right shadow-sm">
                                    {formatCurrency(principal).split('.')[0]}
                                </div>
                            </div>
                            <input
                                type="range"
                                min="25000"
                                max="5000000"
                                step="25000"
                                value={principal}
                                onChange={(e) => setPrincipal(Number(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#004C8F]"
                            />
                            <div className="flex justify-between text-xs text-slate-400 font-medium mt-2">
                                <span>₹25,000</span>
                                <span>₹50,00,000</span>
                            </div>
                        </div>

                        {/* Tenure */}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <label className="text-sm font-semibold text-slate-700">Loan Tenure</label>
                                <div className="bg-white border border-gray-200 px-4 py-1.5 rounded text-[#004C8F] font-bold text-lg min-w-[120px] text-right shadow-sm">
                                    {tenureYears} Years
                                </div>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="7"
                                step="1"
                                value={tenureYears}
                                onChange={(e) => setTenureYears(Number(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#004C8F]"
                            />
                            <div className="flex justify-between text-xs text-slate-400 font-medium mt-2">
                                <span>1 Year</span>
                                <span>7 Years</span>
                            </div>
                        </div>

                        {/* Interest Rate */}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <label className="text-sm font-semibold text-slate-700">Interest Rate (% P.A.)</label>
                                <div className="bg-white border border-gray-200 px-4 py-1.5 rounded text-[#004C8F] font-bold text-lg min-w-[120px] text-right shadow-sm">
                                    {interestRate}%
                                </div>
                            </div>
                            <input
                                type="range"
                                min="9.99"
                                max="24.00"
                                step="0.01"
                                value={interestRate}
                                onChange={(e) => setInterestRate(Number(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#004C8F]"
                            />
                            <div className="flex justify-between text-xs text-slate-400 font-medium mt-2">
                                <span>9.99%</span>
                                <span>24%</span>
                            </div>
                        </div>

                    </div>

                    {/* Right Side: Results */}
                    <div className="lg:col-span-2">
                        <div className="bg-[#F9FAFB] border border-[#CBD5E1] rounded-xl overflow-hidden h-full flex flex-col shadow-sm">

                            <div className="p-6 md:p-8 bg-[#004C8F] text-white">
                                <p className="text-blue-100 text-sm font-medium mb-1 tracking-wider uppercase">Monthly EMI</p>
                                <h3 className="text-4xl md:text-5xl font-bold tracking-tight">
                                    {formatCurrency(emi).split('.')[0]}
                                </h3>
                            </div>

                            <div className="p-6 md:p-8 flex-grow flex flex-col justify-between bg-white">
                                <div className="space-y-5">
                                    <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                                        <span className="text-slate-600 font-medium">Principal Amount</span>
                                        <span className="font-bold text-slate-800">{formatCurrency(principal).split('.')[0]}</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                                        <span className="text-slate-600 font-medium">Interest Amount</span>
                                        <span className="font-bold text-slate-800">{formatCurrency(totalInterest).split('.')[0]}</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-3">
                                        <span className="text-slate-800 font-bold">Total Amount Payable</span>
                                        <span className="font-bold text-[#004C8F]">{formatCurrency(totalAmount).split('.')[0]}</span>
                                    </div>
                                </div>

                                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                    <button className="flex-1 bg-[#ED232A] text-white font-bold py-3 px-4 rounded shadow-sm hover:bg-red-700 transition-colors uppercase tracking-wide text-sm">
                                        Apply Now
                                    </button>
                                    <button className="flex-1 bg-white border border-[#004C8F] text-[#004C8F] font-bold py-3 px-4 rounded hover:bg-blue-50 transition-colors uppercase tracking-wide text-sm">
                                        Know More
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoanCalculator;
