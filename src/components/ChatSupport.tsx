import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface ChatMessage {
    id: string;
    text: string;
    sender: 'user' | 'ai';
}

// Intent Map based on user requirements
const INTENT_RESPONSES = [
    {
        keywords: ['car loan', 'home loan', 'personal loan', 'loan', 'emi', 'eligibility'],
        reply: "You can apply for a car loan through our Loans section. NeoBank offers up to 90% vehicle financing with flexible EMI options."
    },
    {
        keywords: ['savings', 'account', 'open account', 'current account', 'salary'],
        reply: "Our Digital Savings Account offers up to 7.25% interest with zero balance requirement and instant video KYC."
    },
    {
        keywords: ['transfer', 'send money', 'upi', 'imps', 'neft', 'rtgs', 'fund'],
        reply: "You can transfer funds instantly using UPI, IMPS, NEFT, or RTGS from the Fund Transfer section."
    },
    {
        keywords: ['credit card', 'debit card', 'card'],
        reply: "We offer rewarding Credit and Debit cards. You can manage them directly from the Cards section in your dashboard."
    },
    {
        keywords: ['deposit', 'investment', 'fd', 'fixed deposit'],
        reply: "Maximize your wealth using our high-yield Fixed Deposits. Open one instantly from the Deposits menu."
    },
    {
        keywords: ['bill', 'billpay', 'payment', 'recharge'],
        reply: "You can pay utility bills, recharge your phone, or manage credit card payments via the BillPay section."
    },
    {
        keywords: ['kyc', 'verification', 'video kyc'],
        reply: "KYC verification can be completed 100% digitally via a 3-minute Video KYC call. Keep your PAN card handy."
    },
    {
        keywords: ['hello', 'hi', 'hey', 'help', 'support', 'agent', 'human'],
        reply: "I'm here to assist with banking services such as accounts, loans, cards, deposits, and transactions."
    }
];

const QUICK_ACTIONS = [
    "Apply for Loan",
    "Open Savings Account",
    "Check Loan Eligibility",
    "Contact Support"
];

const ChatSupport = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');

    // Initialize from session storage or use default greeting
    const [messages, setMessages] = useState<ChatMessage[]>(() => {
        const saved = sessionStorage.getItem('neobank_chat_history');
        if (saved) {
            try { return JSON.parse(saved); } catch (e) { }
        }
        return [{ id: 'initial', text: 'Hi! How can I help you with your banking today?', sender: 'ai' }];
    });

    const { token } = useAuth();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Save history aggressively
    useEffect(() => {
        sessionStorage.setItem('neobank_chat_history', JSON.stringify(messages));
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const getBotResponse = (query: string): string => {
        const lowerQ = query.toLowerCase();

        // Check for banking intents
        for (const intent of INTENT_RESPONSES) {
            if (intent.keywords.some(kw => lowerQ.includes(kw))) {
                return intent.reply;
            }
        }

        // Exact fallback from user requirements for non-banking/unknown queries
        return "I'm here to assist with banking services such as accounts, loans, cards, deposits, and transactions.";
    };

    const handleSendMessage = (textOverride?: string) => {
        const textToSend = textOverride || message;
        if (!textToSend.trim()) return;

        // 1. Add User Message
        const userMsg: ChatMessage = { id: Date.now().toString() + '-user', text: textToSend, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        if (!textOverride) setMessage('');

        // 2. Generate and Add AI Response (Instantly)
        setTimeout(() => {
            const aiReply = getBotResponse(textToSend);
            const aiMsg: ChatMessage = { id: Date.now().toString() + '-ai', text: aiReply, sender: 'ai' };
            setMessages(prev => [...prev, aiMsg]);
        }, 400); // Tiny delay so it feels like a chat interface
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Chat Window */}
            {isOpen && (
                <div className="bg-white w-80 sm:w-96 rounded-2xl shadow-2xl border border-gray-200 overflow-hidden mb-4 flex flex-col animate-in fade-in slide-in-from-bottom-5 duration-200">

                    {/* Header */}
                    <div className="bg-[#004C8F] text-white px-4 py-4 flex justify-between items-center shadow-md z-20 relative overflow-hidden">
                        <div className="absolute right-0 top-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
                        <div className="flex items-center space-x-3 relative z-10">
                            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                                <MessageCircle size={20} className="text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm tracking-wide">NeoBank Assistant</h3>
                                <p className="text-[10px] text-blue-200 uppercase tracking-widest font-semibold mt-0.5 flex items-center">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse"></span> Online
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-blue-100 hover:text-white hover:bg-white/10 transition-colors p-1.5 rounded-lg relative z-10"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="p-4 h-80 overflow-y-auto bg-[#F4F7FB] flex flex-col space-y-4">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`
                                    px-4 py-2.5 rounded-2xl text-[13.5px] shadow-sm max-w-[85%] whitespace-pre-wrap leading-relaxed
                                    ${msg.sender === 'user'
                                        ? 'bg-[#004C8F] text-white rounded-tr-sm'
                                        : 'bg-white border border-gray-100 text-slate-700 rounded-tl-sm'
                                    }
                                `}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Actions (Horizontal Scroll) */}
                    <div className="bg-white px-3 py-2 border-t border-gray-100 flex overflow-x-auto space-x-2 scrollbar-none items-center shadow-[0_-2px_15px_rgba(0,0,0,0.02)] relative z-10">
                        {QUICK_ACTIONS.map((action, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleSendMessage(action)}
                                className="whitespace-nowrap flex-shrink-0 bg-blue-50 hover:bg-[#004C8F] text-[#004C8F] hover:text-white border border-blue-100 px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors flex items-center group"
                            >
                                {action}
                                <ChevronRight size={12} className="ml-1 opacity-50 group-hover:opacity-100" />
                            </button>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="p-3 bg-white border-t border-gray-50 z-20">
                        <div className="flex items-center bg-[#F4F7FB] border border-gray-200 rounded-xl px-4 py-2 focus-within:ring-2 focus-within:ring-[#004C8F]/20 focus-within:border-[#004C8F] transition-all shadow-inner">
                            <input
                                type="text"
                                placeholder="Type your banking question..."
                                className="flex-1 bg-transparent border-none focus:outline-none text-[13px] text-slate-700 placeholder-slate-400 font-medium"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleSendMessage();
                                }}
                            />
                            <button
                                className={`p-2 rounded-lg transition-colors ml-2 flex items-center justify-center ${message.trim() ? 'bg-[#004C8F] text-white hover:bg-blue-800 shadow-sm' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                                onClick={() => handleSendMessage()}
                                disabled={!message.trim()}
                            >
                                <Send size={16} className={message.trim() ? 'translate-x-[1px]' : ''} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-[0_8px_20px_-4px_rgba(0,76,143,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(0,76,143,0.5)] z-50 ${isOpen ? 'bg-slate-800 text-white hover:bg-slate-900 rotate-90 scale-95' : 'bg-[#004C8F] text-white hover:-translate-y-1 hover:scale-105'}`}
            >
                {isOpen ? <X size={24} className="-rotate-90" /> : <MessageCircle size={26} />}
            </button>
        </div>
    );
};

export default ChatSupport;
