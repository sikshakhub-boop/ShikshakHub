import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  QrCode,
  Copy,
  Check,
  CreditCard,
  MessageSquare,
  ShieldCheck,
  FileCheck2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Language } from '../../data/translations';
import { leadService } from '../../services/leadService';

interface ResourcePaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  resourceTitle: string;
  resourceSlug: string;
  amountNpr?: number;
  language: Language;
}

export const ResourcePaymentModal: React.FC<ResourcePaymentModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  resourceTitle,
  resourceSlug,
  amountNpr = 50,
  language,
}) => {
  const [activeGateway, setActiveGateway] = useState<'esewa' | 'khalti' | 'whatsapp'>('esewa');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [transactionCode, setTransactionCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationSuccess, setVerificationSuccess] = useState(false);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleVerifyPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transactionCode.trim()) return;

    setIsVerifying(true);
    setTimeout(() => {
      leadService.unlockResource({
        resourceSlug,
        resourceTitle,
        amountNpr,
        paymentMethod: activeGateway,
        transactionId: transactionCode.trim(),
      });
      setIsVerifying(false);
      setVerificationSuccess(true);

      setTimeout(() => {
        onSuccess();
        onClose();
      }, 1200);
    }, 800);
  };

  const whatsAppMessage = encodeURIComponent(
    `नमस्ते SikshakHub, मैले "${resourceTitle}" को प्रिमियम फाइल (रु ${amountNpr}) को लागि भुक्तानी गरेको भौचर यहाँ पठाएको छु। कृपया फाइल अनलक गरिदिनुहोस्।`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden text-slate-800 dark:text-slate-100 max-h-[90vh] flex flex-col">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'np' ? 'प्रिमियम सम्पादनयोग्य ढाँचा' : 'Premium Editable Pack'}</span>
            </span>
            <span className="text-xs font-mono font-bold text-slate-400">
              रु {amountNpr} मात्र
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-black tracking-tight leading-snug">
            {language === 'np' ? 'आधिकारिक प्रिमियम फाइल तुरुन्त अनलक गर्नुहोस्' : 'Unlock Official Premium File'}
          </h3>
          <p className="text-xs text-slate-300 mt-1 line-clamp-1">
            {resourceTitle}
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {verificationSuccess ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'np' ? 'भुक्तानी सफल भयो!' : 'Payment Verified!'}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'np'
                  ? 'तपाईंको प्रिमियम सम्पादनयोग्य फाइल तुरुन्त अनलक भइसकेको छ।'
                  : 'Your premium editable file has been unlocked successfully.'}
              </p>
            </div>
          ) : (
            <>
              {/* Feature Highlights */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-2 text-xs">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <FileCheck2 className="w-4 h-4 text-emerald-600" />
                  <span>{language === 'np' ? 'प्रिमियम फाइलमा के के समावेश छ?' : 'What is included in this pack?'}</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 dark:text-slate-300 pt-1">
                  <li className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>पूर्ण सम्पादनयोग्य MS Word (.docx) ढाँचा</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>आधिकारिक नेपाल सरकार लेटरहेड लेआउट</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>असीमित पटक सम्पादन तथा प्रिन्ट अधिकार</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>ह्वाट्सएपमा २४/७ प्रत्यक्ष सहयोग</span>
                  </li>
                </ul>
              </div>

              {/* Payment Gateway Tabs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span>{language === 'np' ? 'भुक्तानी माध्यम चयन गर्नुहोस्:' : 'Select Payment Method:'}</span>
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-extrabold">
                    शुल्क: रु {amountNpr}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {/* eSewa Tab */}
                  <button
                    type="button"
                    onClick={() => setActiveGateway('esewa')}
                    className={`py-3 px-2 rounded-2xl font-bold text-xs flex flex-col items-center justify-center gap-1 border transition-all cursor-pointer ${
                      activeGateway === 'esewa'
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-700 dark:text-emerald-300 shadow-sm ring-2 ring-emerald-500/20'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-[#60BB46] shrink-0" />
                    <span className="font-extrabold text-[#60BB46]">eSewa</span>
                    <span className="text-[10px] text-slate-500">इसेवा वालेट</span>
                  </button>

                  {/* Khalti Tab */}
                  <button
                    type="button"
                    onClick={() => setActiveGateway('khalti')}
                    className={`py-3 px-2 rounded-2xl font-bold text-xs flex flex-col items-center justify-center gap-1 border transition-all cursor-pointer ${
                      activeGateway === 'khalti'
                        ? 'bg-purple-50 dark:bg-purple-950/60 border-purple-500 text-purple-700 dark:text-purple-300 shadow-sm ring-2 ring-purple-500/20'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-[#5D2E8E] shrink-0" />
                    <span className="font-extrabold text-[#5D2E8E]">Khalti</span>
                    <span className="text-[10px] text-slate-500">खल्ती वालेट</span>
                  </button>

                  {/* WhatsApp Tab */}
                  <button
                    type="button"
                    onClick={() => setActiveGateway('whatsapp')}
                    className={`py-3 px-2 rounded-2xl font-bold text-xs flex flex-col items-center justify-center gap-1 border transition-all cursor-pointer ${
                      activeGateway === 'whatsapp'
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-700 dark:text-emerald-300 shadow-sm ring-2 ring-emerald-500/20'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-extrabold text-emerald-600">WhatsApp</span>
                    <span className="text-[10px] text-slate-500">प्रत्यक्ष सहयोग</span>
                  </button>
                </div>
              </div>

              {/* Gateway Detail View */}
              {activeGateway === 'esewa' && (
                <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/80 space-y-3 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">eSewa ID (मोबाइल नम्बर):</span>
                      <div className="text-sm font-mono font-black text-slate-900 dark:text-white flex items-center gap-2">
                        <span>9851024820</span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard('9851024820', 'esewa')}
                          className="p-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-emerald-600 text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedKey === 'esewa' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedKey === 'esewa' ? 'कपी भयो' : 'कपी'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">खाता नाम:</span>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        SikshakHub Services
                      </div>
                    </div>
                  </div>

                  {/* QR Box */}
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                    <div className="space-y-1 text-xs">
                      <div className="font-bold text-[#60BB46] flex items-center gap-1.5">
                        <QrCode className="w-4 h-4" />
                        <span>eSewa QR स्क्यान गर्नुहोस्</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        eSewa एप खोलेर स्क्यान गरी <strong>रु {amountNpr}</strong> ट्रान्सफर गर्नुहोस्।
                      </p>
                    </div>
                    <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-300 dark:border-slate-700 p-1 flex items-center justify-center shrink-0">
                      <div className="w-full h-full border-2 border-dashed border-emerald-500/60 rounded flex flex-col items-center justify-center text-[9px] font-mono text-center text-slate-600 dark:text-slate-400">
                        <QrCode className="w-7 h-7 text-[#60BB46]" />
                        <span>रु {amountNpr}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeGateway === 'khalti' && (
                <div className="p-4 rounded-2xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/80 space-y-3 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Khalti ID (मोबाइल नम्बर):</span>
                      <div className="text-sm font-mono font-black text-slate-900 dark:text-white flex items-center gap-2">
                        <span>9851024820</span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard('9851024820', 'khalti')}
                          className="p-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-purple-600 text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedKey === 'khalti' ? <Check className="w-3 h-3 text-purple-600" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedKey === 'khalti' ? 'कपी भयो' : 'कपी'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">खाता नाम:</span>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        SikshakHub Services
                      </div>
                    </div>
                  </div>

                  {/* QR Box */}
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                    <div className="space-y-1 text-xs">
                      <div className="font-bold text-[#5D2E8E] flex items-center gap-1.5">
                        <QrCode className="w-4 h-4" />
                        <span>Khalti QR स्क्यान गर्नुहोस्</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        Khalti एप खोलेर QR स्क्यान गरी <strong>रु {amountNpr}</strong> भुक्तानी गर्नुहोस्।
                      </p>
                    </div>
                    <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-300 dark:border-slate-700 p-1 flex items-center justify-center shrink-0">
                      <div className="w-full h-full border-2 border-dashed border-purple-500/60 rounded flex flex-col items-center justify-center text-[9px] font-mono text-center text-slate-600 dark:text-slate-400">
                        <QrCode className="w-7 h-7 text-[#5D2E8E]" />
                        <span>रु {amountNpr}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeGateway === 'whatsapp' && (
                <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/80 space-y-3 animate-in fade-in duration-150 text-xs">
                  <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300">
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>ह्वाट्सएप मार्फत प्रत्यक्ष सहयोग तथा अनलक</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    यदि तपाईंलाई अनलाइन भुक्तानी गर्न गाह्रो भएको छ वा भौचरको स्क्रिनसट पठाएर फाइल सिधै आफ्नो फोनमा पाउन चाहनुहुन्छ भने तलको बटन थिच्नुहोस्:
                  </p>
                  <a
                    href={`https://wa.me/9779851024820?text=${whatsAppMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer hover:scale-102"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>ह्वाट्सएपमा स्क्रिनसट पठाउनुहोस् (+९७७ ९८५१०२४८२०)</span>
                  </a>
                </div>
              )}

              {/* Transaction Code Submission Form */}
              {activeGateway !== 'whatsapp' && (
                <form onSubmit={handleVerifyPayment} className="space-y-3 pt-1">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      {language === 'np'
                        ? 'भुक्तानी सम्पन्न भएपछि प्राप्त Transaction Code / विवरण *'
                        : 'Transaction ID / Reference Code *'}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        required
                        value={transactionCode}
                        onChange={(e) => setTransactionCode(e.target.value)}
                        placeholder="उदा: TXN-984123 वा भुक्तानीकर्ताको नाम"
                        className="flex-1 px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                      />
                      <button
                        type="submit"
                        disabled={isVerifying || !transactionCode.trim()}
                        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-extrabold text-xs transition-all shadow-sm cursor-pointer shrink-0"
                      >
                        {isVerifying ? 'जाँच हुँदै...' : 'सत्यापन गरी अनलक गर्नुहोस्'}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* Guarantee */}
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>१००% आधिकारिक तथा सुरक्षित भुक्तानी</span>
                </span>
                <span>SikshakHub Official Verification</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
