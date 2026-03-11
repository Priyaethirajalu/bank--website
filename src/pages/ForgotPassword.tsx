import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ShieldCheck, Mail, Smartphone } from 'lucide-react';

const ForgotPassword = () => {
    const [step, setStep] = useState(1);
    const [id, setId] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate OTP sending
        setTimeout(() => {
            setIsLoading(false);
            setStep(2);
            setMessage('A 6-digit OTP has been sent to your registered mobile number and email.');
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center p-4 font-sans">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
            >
                <div className="mb-8">
                    <button
                        onClick={() => navigate('/login')}
                        className="flex items-center text-slate-500 hover:text-[#004C8F] transition-colors text-sm font-bold mb-6"
                    >
                        <ArrowLeft size={16} className="mr-2" /> Back to Login
                    </button>
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Recover Access</h2>
                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                        {step === 1
                            ? "Enter your Customer ID to verify your identity and reset your IPIN."
                            : "Enter the OTP sent to your device."}
                    </p>
                </div>

                {message && (
                    <div className="bg-emerald-50 text-emerald-700 p-3 rounded-lg border border-emerald-100 text-xs font-medium mb-6">
                        {message}
                    </div>
                )}

                <form onSubmit={step === 1 ? handleSubmit : (e) => { e.preventDefault(); navigate('/login'); }} className="space-y-6">
                    {step === 1 ? (
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Customer ID</label>
                            <input
                                type="text"
                                maxLength={10}
                                value={id}
                                onChange={(e) => setId(e.target.value.replace(/\D/g, ''))}
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#004C8F]/20 focus:border-[#004C8F] transition-all text-slate-800 font-semibold bg-slate-50 focus:bg-white"
                                placeholder="Enter 10-digit ID"
                                required
                            />
                        </div>
                    ) : (
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Verification Code (OTP)</label>
                            <input
                                type="text"
                                maxLength={6}
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#004C8F]/20 focus:border-[#004C8F] transition-all text-slate-800 font-semibold bg-slate-50 focus:bg-white tracking-[1em] text-center"
                                placeholder="••••••"
                                required
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-[#004C8F] text-white py-3.5 rounded-lg font-bold text-lg hover:bg-[#003A70] transition-colors shadow-md flex justify-center items-center disabled:opacity-70"
                    >
                        {isLoading ? 'Processing...' : step === 1 ? 'Send Recovery Code' : 'Verify & Reset IPIN'}
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-center text-center">
                    <div className="flex -space-x-2 mr-3">
                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#004C8F] border-2 border-white">
                            <Mail size={14} />
                        </div>
                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#004C8F] border-2 border-white">
                            <Smartphone size={14} />
                        </div>
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium leading-tight">
                        We will send a secure code to your<br />linked mobile and email.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default ForgotPassword;
