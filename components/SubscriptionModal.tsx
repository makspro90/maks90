import React, { useState } from 'react';
import { X, CheckCircle, CreditCard, Smartphone, ShieldCheck, Lock } from 'lucide-react';
import { User } from '../types';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  user: User;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose, onSuccess, user }) => {
  const [paymentMethod, setPaymentMethod] = useState<'BLIK' | 'CARD' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [inputValue, setInputValue] = useState('');

  if (!isOpen) return null;

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment delay
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/90 backdrop-blur-md">
      <div className="bg-brand-card border border-slate-700 rounded-2xl w-full max-w-lg p-0 relative shadow-2xl overflow-hidden animate-fade-in-up">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-brand-card p-6 border-b border-slate-700 relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
          <h2 className="text-2xl font-bold text-white mb-1">Odblokuj Pełny Dostęp</h2>
          <p className="text-slate-400 text-sm">Pulsifly Premium - Analiza AI bez limitów</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Price Box */}
          <div className="bg-brand-accent/10 border border-brand-accent/30 rounded-xl p-6 text-center">
             <p className="text-slate-400 text-sm uppercase tracking-wider font-semibold mb-1">Subskrypcja Miesięczna</p>
             <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-extrabold text-white">50</span>
                <span className="text-xl text-slate-300 font-medium">PLN</span>
                <span className="text-slate-500 text-sm">/mies</span>
             </div>
             <p className="text-xs text-slate-500 mt-2">Anuluj w dowolnym momencie.</p>
          </div>

          {/* Features List */}
          <div className="space-y-2 text-sm text-slate-300">
             <div className="flex items-center gap-2">
               <CheckCircle size={16} className="text-emerald-400" />
               Nielimitowane analizy AI (Forex, Krypto, Akcje)
             </div>
             <div className="flex items-center gap-2">
               <CheckCircle size={16} className="text-emerald-400" />
               Sygnały transakcyjne w czasie rzeczywistym
             </div>
             <div className="flex items-center gap-2">
               <CheckCircle size={16} className="text-emerald-400" />
               Wsparcie priorytetowe
             </div>
          </div>

          <div className="h-px bg-slate-700 w-full"></div>

          {/* Payment Method Selection */}
          {!paymentMethod ? (
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setPaymentMethod('BLIK')}
                className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-600 bg-slate-800 hover:bg-slate-700 hover:border-brand-accent transition-all group"
              >
                <Smartphone size={32} className="text-white mb-2 group-hover:text-brand-accent" />
                <span className="font-bold text-white">BLIK</span>
              </button>
              <button 
                onClick={() => setPaymentMethod('CARD')}
                className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-600 bg-slate-800 hover:bg-slate-700 hover:border-brand-accent transition-all group"
              >
                <CreditCard size={32} className="text-white mb-2 group-hover:text-brand-accent" />
                <span className="font-bold text-white">Karta</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handlePayment} className="space-y-4 animate-fade-in">
              <button 
                type="button"
                onClick={() => setPaymentMethod(null)}
                className="text-xs text-slate-400 hover:text-white mb-2 flex items-center gap-1"
              >
                 &larr; Zmień metodę
              </button>

              {paymentMethod === 'BLIK' ? (
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Kod BLIK</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      maxLength={6}
                      placeholder="000 000"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 text-center text-2xl tracking-widest font-mono text-white focus:ring-2 focus:ring-brand-accent focus:outline-none"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value.replace(/[^0-9]/g, ''))}
                      required
                    />
                  </div>
                  <p className="text-xs text-center text-slate-500 mt-2">Potwierdź transakcję w aplikacji bankowej.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Numer Karty</label>
                    <input 
                      type="text" 
                      placeholder="0000 0000 0000 0000"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 px-4 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm text-slate-400 mb-1">Data (MM/YY)</label>
                        <input type="text" placeholder="MM/YY" className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 px-4 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none" required />
                     </div>
                     <div>
                        <label className="block text-sm text-slate-400 mb-1">CVC</label>
                        <input type="text" placeholder="123" className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 px-4 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none" required />
                     </div>
                  </div>
                </div>
              )}

              <button 
                type="submit" 
                disabled={isProcessing}
                className={`w-full py-3 rounded-lg font-bold text-white transition-all flex items-center justify-center gap-2
                  ${isProcessing ? 'bg-slate-600 cursor-wait' : 'bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/20'}
                `}
              >
                {isProcessing ? (
                  <>Przetwarzanie...</>
                ) : (
                  <><Lock size={16} /> Zapłać 50.00 PLN</>
                )}
              </button>
            </form>
          )}
        </div>

        <div className="bg-slate-900 p-4 flex items-center justify-center gap-2 text-xs text-slate-500">
          <ShieldCheck size={14} /> Bezpieczna płatność SSL. Operator płatności: DemoPay.
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;