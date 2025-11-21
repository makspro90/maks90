import React, { useState } from 'react';
import { X, Mail, Lock, User, Key, Eye, EyeOff, AlertCircle } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  view: 'LOGIN' | 'REGISTER';
  onClose: () => void;
  onSwitchView: (view: 'LOGIN' | 'REGISTER') => void;
  onLogin: (email: string, password: string) => void;
  onRegister: (email: string, password: string, name: string, referrerCode?: string) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ 
  isOpen, view, onClose, onSwitchView, onLogin, onRegister 
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [referrerCode, setReferrerCode] = useState('');
  
  // UI States
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const validateForm = (): boolean => {
    setError(null);
    
    if (!email || !email.includes('@')) {
      setError('Wprowadź poprawny adres email.');
      return false;
    }

    if (!password || password.length < 6) {
      setError('Hasło musi mieć co najmniej 6 znaków.');
      return false;
    }

    if (view === 'REGISTER' && !name.trim()) {
      setError('Podaj swoje imię.');
      return false;
    }

    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    if (view === 'LOGIN') {
      onLogin(email, password);
    } else {
      onRegister(email, password, name, referrerCode);
    }
  };

  const switchView = (newView: 'LOGIN' | 'REGISTER') => {
    setError(null);
    setEmail('');
    setPassword('');
    setName('');
    setReferrerCode('');
    onSwitchView(newView);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-brand-card border border-slate-700 rounded-2xl w-full max-w-md p-6 relative shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-bold text-white mb-2 text-center">
          {view === 'LOGIN' ? 'Witaj ponownie' : 'Dołącz do Pulsifly'}
        </h2>
        <p className="text-slate-400 text-sm text-center mb-6">
          {view === 'LOGIN' ? 'Zaloguj się, aby kontynuować analizę.' : 'Rozpocznij darmowy okres próbny.'}
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-400 text-sm animate-pulse">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {view === 'REGISTER' && (
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Imię</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 text-slate-500" size={18} />
                <input
                  type="text"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none transition-all"
                  placeholder="Twoje Imię"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 text-slate-500" size={18} />
              <input
                type="email"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none transition-all"
                placeholder="twoj@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
             <label className="block text-sm font-medium text-slate-400">Hasło</label>
             {view === 'LOGIN' && (
               <button type="button" className="text-xs text-brand-accent hover:underline" onClick={() => alert("Funkcja resetowania hasła w budowie.")}>
                 Nie pamiętasz hasła?
               </button>
             )}
            </div>
             <div className="relative">
              <Lock className="absolute left-3 top-2.5 text-slate-500" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 pl-10 pr-10 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
             </div>
          </div>

          {view === 'REGISTER' && (
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Kod Polecający (Opcjonalnie)</label>
              <div className="relative">
                <Key className="absolute left-3 top-2.5 text-slate-500" size={18} />
                <input
                  type="text"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-brand-accent focus:outline-none transition-all"
                  placeholder="Kod Partnera"
                  value={referrerCode}
                  onChange={(e) => setReferrerCode(e.target.value)}
                />
              </div>
              <p className="text-xs text-emerald-400/80 mt-1 ml-1">Wpisz kod, aby wesprzeć partnera!</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-brand-accent hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-all mt-4 shadow-lg shadow-brand-accent/20 active:scale-95"
          >
            {view === 'LOGIN' ? 'Zaloguj się' : 'Zarejestruj się'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-slate-400 text-sm">
            {view === 'LOGIN' ? 'Nie masz jeszcze konta?' : 'Masz już konto?'}
            <button 
              onClick={() => switchView(view === 'LOGIN' ? 'REGISTER' : 'LOGIN')}
              className="ml-2 text-brand-accent hover:underline font-medium"
            >
              {view === 'LOGIN' ? 'Zarejestruj się' : 'Zaloguj się'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;