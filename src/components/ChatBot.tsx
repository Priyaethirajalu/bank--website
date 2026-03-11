import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; isUser: boolean }[]>([
    { text: 'Hi! How can I help you with your banking today?', isUser: false },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages((prev) => [...prev, { text: userMessage, isUser: true }]);
    setInput('');

    // Show typing indicator (optional, but good UX)
    // For now, we just wait for the response

    const lowerMsg = userMessage.toLowerCase();

    setTimeout(() => {
      let reply = "I'm here to assist with banking services such as accounts, loans, cards, deposits, and transactions.";

      if (lowerMsg.includes('savings')) {
        reply = "Our Digital Savings Account offers zero balance maintenance and up to 7% interest p.a. You can view your balance in the Accounts tab.";
      } else if (lowerMsg.includes('current account')) {
        reply = "Our Current Accounts provide high daily limits and overdraft facilities perfect for your business needs.";
      } else if (lowerMsg.includes('home loan')) {
        reply = "You can apply for a Home Loan through our Loans section. We offer competitive interest rates starting at 8.5% with flexible repayment up to 30 years.";
      } else if (lowerMsg.includes('car loan') || lowerMsg.includes('auto loan')) {
        reply = "You can apply for a car loan through our Loans section. NeoBank offers up to 90% vehicle financing with flexible EMI options.";
      } else if (lowerMsg.includes('personal loan') || lowerMsg.includes('loan')) {
        reply = "We offer instant Personal Loans up to ₹10 Lakhs with minimum documentation. Check your eligibility in the Loans section.";
      } else if (lowerMsg.includes('credit card') || lowerMsg.includes('debit card') || lowerMsg.includes('card')) {
        reply = "Manage your cards in the Cards section. You can view limits, pay bills, and instantly block or replace your debit or credit cards.";
      } else if (lowerMsg.includes('deposit') || lowerMsg.includes('fixed deposit') || lowerMsg.includes('investment')) {
        reply = "Earn up to 7.25% p.a. on Fixed Deposits! You can instantly open and manage FDs from the Deposits section.";
      } else if (lowerMsg.includes('transfer') || lowerMsg.includes('send money') || lowerMsg.includes('neft') || lowerMsg.includes('rtgs') || lowerMsg.includes('imps') || lowerMsg.includes('upi')) {
        reply = "You can instantly transfer funds using IMPS, NEFT, RTGS, or UPI in the Fund Transfer section. Make sure your beneficiary is added first.";
      } else if (lowerMsg.includes('bill') || lowerMsg.includes('recharge') || lowerMsg.includes('pay')) {
        reply = "Pay your electricity, water, DTH bills, or recharge your mobile instantly through the BillPay section.";
      } else if (lowerMsg.includes('kyc')) {
        reply = "Video KYC allows you to complete your verification fully online in under 5 minutes. Would you like to start the process now?";
      } else if (lowerMsg.includes('account opening') || lowerMsg.includes('open account')) {
        reply = "You can easily open a new account online. Please visit our Account Opening portal to start.";
      } else if (lowerMsg.includes('emi') || lowerMsg.includes('eligibility')) {
        reply = "You can calculate your EMI and check your loan eligibility directly using the calculators available in the Loans section.";
      }

      setMessages((prev) => [...prev, { text: reply, isUser: false }]);
    }, 600);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-20 right-4 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-30 ${isOpen ? 'hidden' : 'block'
          }`}
      >
        <MessageCircle size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-20 right-4 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 z-40 overflow-hidden flex flex-col max-h-[500px]"
          >
            <div className="bg-blue-900 text-white p-4 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <h3 className="font-bold">Support Chat</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-blue-800 p-1 rounded">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-3 h-64">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.isUser
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm'
                      }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3 bg-white border-t border-gray-100 flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-blue-500 text-sm"
              />
              <button
                onClick={handleSend}
                className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
