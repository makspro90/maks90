import React, { useState } from 'react';
import { User } from '../types';
import { Copy, DollarSign, Users, TrendingUp, Wallet, ArrowRight, CreditCard, CheckCircle } from 'lucide-react';

interface AffiliatePanelProps {
  user: User;
  onSimulateSale: () => void;
  onWithdraw: (amount: number) => void;
  onClose: () => void;
}

const AffiliatePanel: React.FC<AffiliatePanelProps> = ({ user, onSimulateSale, onWithdraw, onClose }) => {
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState<string>('');
  const [bankAccount, setBankAccount] = useState('');
  const [holderName, setHolderName] = useState('');

  const copyToClipboard = () => {
    navigator.clipboard.writeText(user.referralCode);
    alert("Kod skopiowany do schowka!");
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(withdrawAmount);
    if (isNaN(amount) || amount <= 0) return;
    if (amount > user.earnings) {
      alert("Nie masz wystarczających środków.");
      return;
    }
    
    onWithdraw(amount);
    setIsWithdrawOpen(false);
    setWithdrawAmount('');
  };

  return (
    <div className="bg-brand-card border border-slate-700 rounded-2xl p-6 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Panel Partnerski Pulsifly</h2>
        <button onClick={onClose} className="text-sm text-slate-400 hover:text-white">Zamknij</button>
      </div>

      {/* Withdrawal Modal / Overlay */}
      {isWithdrawOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-brand-card border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl animate-fade-in-up">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Wallet className="text-emerald-400"/> Zleć Wypłatę
              </h3>
              <button onClick={() => setIsWithdrawOpen(false)} className="text-slate-400 hover:text-white">Zamknij</button>
            </div>
            
            <div className="mb-4 p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <p className="text-xs text-emerald-400">Dostępne środki:</p>
              <p className="text-2xl font-bold text-white">{user.earnings.toFixed(2)} PLN</p>
            </div>

            <form onSubmit={handleWithdrawSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Numer Konta (IBAN)</label>
                <div className="relative">
                   <CreditCard className="absolute left-3 top-2.5 text-slate-500" size={16}/>
                   <input 
                    type="text" 
                    required
                    placeholder="PL 00 0000 0000..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    value={bankAccount}
                    onChange={(e) => setBankAccount(e.target.value)}
                   />
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-slate-400 mb-1">Imię i Nazwisko Właściciela</label>
                <input 
                  type="text" 
                  required
                  placeholder="Jan Kowalski"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 px-4 text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  value={holderName}
                  onChange={(e) => setHolderName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm text-slate-400 mb-1">Kwota do wypłaty (PLN)</label>
                <input 
                  type="number" 
                  required
                  min="1"
                  max={user.earnings}
                  step="0.01"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 px-4 text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle size={18} /> Potwierdź Wypłatę
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Referral Code Card */}
        <div className="bg-gradient-to-br from-blue-600/20 to-brand-card border border-blue-500/30 rounded-xl p-5">
          <h3 className="text-slate-400 text-sm font-medium mb-2">Twój Kod Polecający</h3>
          <div className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-lg border border-slate-700">
            <code className="text-xl font-mono text-blue-400 tracking-wider flex-1">{user.referralCode}</code>
            <button onClick={copyToClipboard} className="text-slate-400 hover:text-white">
              <Copy size={18} />
            </button>
          </div>
          <p className="text-xs text-slate-500 mt-2">Udostępnij ten kod znajomym. Otrzymasz 10% od ich wpłat.</p>
        </div>

        {/* Earnings Card */}
        <div className="bg-gradient-to-br from-emerald-600/20 to-brand-card border border-emerald-500/30 rounded-xl p-5 relative overflow-hidden">
          <h3 className="text-emerald-400 text-sm font-medium mb-2 flex items-center gap-2">
            <DollarSign size={16} /> Twoje Zarobki (10%)
          </h3>
          <div className="text-4xl font-bold text-white mt-1 mb-4">{user.earnings.toFixed(2)} PLN</div>
          
          <button 
            onClick={() => setIsWithdrawOpen(true)}
            disabled={user.earnings <= 0}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors
              ${user.earnings > 0 
                ? 'bg-emerald-500 text-white hover:bg-emerald-400 cursor-pointer shadow-lg shadow-emerald-500/20' 
                : 'bg-slate-700 text-slate-500 cursor-not-allowed'}
            `}
          >
            <Wallet size={16} /> Wypłać środki
          </button>
        </div>

        {/* Referrals Count */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5">
          <h3 className="text-slate-400 text-sm font-medium mb-2 flex items-center gap-2">
            <Users size={16} /> Poleceni Użytkownicy
          </h3>
          <div className="text-4xl font-bold text-white mt-1">{user.referralCount}</div>
          <p className="text-xs text-slate-500 mt-2">Aktywni traderzy</p>
        </div>
      </div>

      {/* How it works & Simulation */}
      <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800">
        <h3 className="text-lg font-semibold text-white mb-4">Jak to działa?</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-slate-300">
          <div className="flex items-start gap-3">
            <div className="bg-brand-accent/20 p-2 rounded text-brand-accent font-bold">1</div>
            <p>Wysyłasz swój kod znajomym lub udostępniasz go w social media.</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="bg-brand-accent/20 p-2 rounded text-brand-accent font-bold">2</div>
            <p>Znajomy rejestruje się w Pulsifly.pl używając Twojego kodu.</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="bg-brand-accent/20 p-2 rounded text-brand-accent font-bold">3</div>
            <p>Zarabiasz 10% od każdej transakcji dokonanej przez poleconego.</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800">
          <h4 className="text-white font-medium mb-2 flex items-center gap-2">
            <TrendingUp size={16} className="text-yellow-500"/> Symulator Zarobków
          </h4>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <p className="text-sm text-slate-400 max-w-lg">
              Kliknij poniższy przycisk, aby symulować, że ktoś z Twoich poleconych dokonał zakupu (np. subskrypcji za 100 PLN). Pozwoli to przetestować funkcję wypłaty.
            </p>
            <button 
              onClick={onSimulateSale}
              className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-slate-600"
            >
              Symuluj Wpływ (+10 PLN)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AffiliatePanel;