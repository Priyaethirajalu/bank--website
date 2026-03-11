import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, FileText, ArrowRight, ShieldCheck, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const KYC = () => {
  const [step, setStep] = useState(2);
  const [isCompleted, setIsCompleted] = useState(false);
  const navigate = useNavigate();

  if (isCompleted) {
    return (
      <div className="max-w-xl mx-auto p-8 w-full bg-[#F4F7FB] min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-10 text-center border border-emerald-100">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-3">KYC Documents Submitted!</h1>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Your documents have been securely uploaded. Our team will verify them within 24 hours. You can now access basic banking features.
          </p>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-[#004C8F] text-white font-bold py-4 rounded-xl shadow-md hover:bg-[#003A70] transition-colors"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 w-full bg-[#F4F7FB] min-h-[calc(100vh-64px)]">

      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-[#004C8F] mb-4 shadow-sm border border-blue-200">
          <ShieldCheck size={32} />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 mb-2 tracking-tight">Complete Your KYC</h1>
        <p className="text-slate-500 text-sm max-w-lg mx-auto leading-relaxed">As per RBI guidelines, please complete your Video KYC to unlock full account limits and access credit products.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative">
        {/* Progress Header */}
        <div className="bg-slate-50 border-b border-gray-100 p-6 sm:px-10 flex justify-between items-center relative z-10">
          <div className="flex flex-col items-center z-10 bg-slate-50 px-2 opacity-60">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm shadow-sm ring-4 ring-white">
              <CheckCircle2 size={20} />
            </div>
            <span className="text-[10px] font-bold text-slate-600 mt-2 uppercase tracking-widest text-center">Basic Info</span>
          </div>

          {/* Connecting Line */}
          <div className="absolute top-10 left-10 right-10 h-0.5 bg-gray-200 -z-0">
            <div className="h-full bg-emerald-500 w-1/2"></div>
          </div>

          <div className="flex flex-col items-center z-10 bg-slate-50 px-2">
            <div className="w-8 h-8 rounded-full bg-[#004C8F] text-white flex items-center justify-center font-bold text-sm shadow-sm ring-4 ring-white">
              2
            </div>
            <span className="text-[10px] font-bold text-[#004C8F] mt-2 uppercase tracking-widest text-center">Documents</span>
          </div>

          <div className="flex flex-col items-center z-10 bg-slate-50 px-2">
            <div className="w-8 h-8 rounded-full bg-white border border-gray-300 text-slate-400 flex items-center justify-center font-bold text-sm shadow-sm ring-4 ring-white">
              3
            </div>
            <span className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest text-center">Video KYC</span>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6 sm:p-10">
          <h3 className="font-bold text-lg text-slate-800 mb-6">Step 2: Upload Documents</h3>

          <div className="space-y-6">

            {/* PAN Card Upload */}
            <div className="border border-gray-200 rounded-xl p-5 hover:border-[#004C8F] transition-all bg-white group cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-600 mr-4 border border-slate-100 group-hover:bg-blue-50 group-hover:text-[#004C8F] transition-colors">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Permanent Account Number (PAN)</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Upload a clear photo of your original PAN card.</p>
                  </div>
                </div>
                <button className="flex items-center text-xs font-bold text-[#004C8F] bg-blue-50 px-3 py-1.5 rounded hover:bg-[#004C8F] hover:text-white transition-all">
                  <UploadCloud size={14} className="mr-1.5" /> Upload File
                </button>
              </div>
            </div>

            {/* Aadhaar Upload */}
            <div className="border border-gray-200 rounded-xl p-5 hover:border-[#004C8F] transition-all bg-white group cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-600 mr-4 border border-slate-100 group-hover:bg-blue-50 group-hover:text-[#004C8F] transition-colors">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Aadhaar Card (Front & Back)</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Ensure all 12 digits and QR code are visible.</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button className="flex justify-center items-center text-xs font-bold text-[#004C8F] bg-blue-50 px-3 py-1.5 rounded hover:bg-[#004C8F] hover:text-white transition-all">
                    <UploadCloud size={14} className="mr-1.5" /> Upload File
                  </button>
                </div>
              </div>
            </div>

            {/* Address Proof */}
            <div className="border border-gray-200 rounded-xl p-5 bg-slate-50 opacity-60">
              <div className="flex items-start justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-slate-400 mr-4 border border-slate-100">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-600">Proof of Address</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Required only if communication address is different.</p>
                  </div>
                </div>
                <button className="flex items-center text-xs font-bold text-slate-400 bg-gray-200 px-3 py-1.5 rounded cursor-not-allowed">
                  Optional
                </button>
              </div>
            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
            <button
              onClick={() => navigate('/')}
              className="text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors px-4 py-2"
            >
              Skip for Now
            </button>
            <button
              onClick={() => setIsCompleted(true)}
              className="flex items-center bg-[#004C8F] text-white font-bold text-sm px-6 py-4 rounded-xl shadow-md hover:bg-[#003A70] transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              Continue to Video KYC <ArrowRight size={16} className="ml-2" />
            </button>
          </div>

        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-6 opacity-40 grayscale">
        <div className="flex items-center gap-2"><div className="w-6 h-6 bg-slate-900 rounded-md"></div><span className="text-[10px] font-bold">DigiLocker</span></div>
        <div className="flex items-center gap-2"><div className="w-6 h-6 bg-[#004C8F] rounded-md"></div><span className="text-[10px] font-bold">UIDAI</span></div>
        <div className="flex items-center gap-2"><div className="w-6 h-6 bg-red-600 rounded-md"></div><span className="text-[10px] font-bold">Income Tax</span></div>
      </div>

      <p className="text-center text-[10px] text-slate-400 mt-8 max-w-xs mx-auto leading-relaxed">
        Your data is encrypted with AES-256 and stored as per RBI Security Guidelines. We do not store your Aadhaar number or biometrics.
      </p>

    </div>
  );
};

export default KYC;
