import React, { useState } from 'react';
import { Activity, TrendingUp, User as UserIcon, LogIn, Info, Crown, Clock } from 'lucide-react';
import { User, AppView } from '../types';

interface NavbarProps {
  currentUser: User | null;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
  onLogout: () => void;
  onOpenSubscribe: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  currentUser, 
  currentView, 
  onNavigate, 
  onOpenAuth, 
  onOpenProfile, 
  onLogout,
  onOpenSubscribe
}) => {
  const [showAiInfo, setShowAiInfo] = useState(false);

  const linkClass = (view: AppView) => `
    px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer
    ${currentView === view 
      ? 'bg-slate-800 text-white border border-slate-700 shadow-sm' 
      : 'text-gray-300 hover:text-white hover:bg-slate-800/50'}
  `;

  const getSubscriptionBadge = () => {
    if (!currentUser) return null;

    if (currentUser.subscriptionStatus === 'ACTIVE') {
      return (
        <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white text-xs font-bold border border-yellow-400/50 shadow-sm shadow-amber-500/20">
          <Crown size={12} fill="currentColor" /> PREMIUM
        </span>
      );
    }

    if (currentUser.subscriptionStatus === 'TRIAL') {
      const end = new Date(currentUser.trialEndsAt).getTime();
      const now = new Date().getTime();
      const daysLeft = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
      
      return (
        <button 
          onClick={onOpenSubscribe}
          className="flex items-center gap-1 px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-bold hover:bg-blue-500/30 transition-colors"
        >
          <Clock size={12} /> {daysLeft > 0 ? `${daysLeft} dni próby` : 'Koniec próby'}
        </button>
      );
    }

    return (
      <button 
        onClick={onOpenSubscribe}
        className="flex items-center gap-1 px-2 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold hover:bg-red-500/30 animate-pulse"
      >
        Wygasła
      </button>
    );
  };

  return (
    <nav className="bg-brand-card border-b border-slate-700/50 sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => onNavigate('ANALYSIS')}
          >
            <div className="bg-gradient-to-tr from-brand-accent to-purple-500 p-2 rounded-lg">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Pulsifly<span className="text-brand-accent">.pl</span>
            </span>
          </div>
          
          {/* Main Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button onClick={() => onNavigate('ANALYSIS')} className={linkClass('ANALYSIS')}>
                Analiza
              </button>
              <button onClick={() => onNavigate('MARKETS')} className={linkClass('MARKETS')}>
                Rynki
              </button>
              <button onClick={() => onNavigate('EDUCATION')} className={linkClass('EDUCATION')}>
                Edukacja
              </button>
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Subscription Status */}
            {getSubscriptionBadge()}

            {/* AI Status Badge with Tooltip */}
            <div className="relative hidden lg:block">
              <button 
                onClick={() => setShowAiInfo(!showAiInfo)}
                className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full border border-emerald-400/20 hover:bg-emerald-400/20 transition-colors"
              >
                <TrendingUp size={12} />
                AI Aktywne
                <Info size={10} className="ml-1 opacity-50"/>
              </button>
              
              {showAiInfo && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowAiInfo(false)}></div>
                  <div className="absolute top-full mt-2 right-0 w-64 bg-slate-800 border border-slate-700 p-3 rounded-xl shadow-xl z-20 text-xs text-slate-300 animate-fade-in">
                    <p className="font-bold text-white mb-1">System Gemini 2.5 Flash Online</p>
                    <p>Wszystkie systemy są sprawne. Pulsifly łączy się w czasie rzeczywistym z silnikiem AI Google.</p>
                  </div>
                </>
              )}
            </div>

            {currentUser ? (
              <div className="flex items-center gap-2">
                <button 
                  onClick={onOpenProfile}
                  className="flex items-center gap-2 bg-brand-accent hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  <UserIcon size={16} />
                  <span className="hidden lg:inline">Partner</span>
                </button>
                <button 
                  onClick={onLogout}
                  className="text-slate-400 hover:text-white text-sm font-medium px-2"
                >
                  Wyloguj
                </button>
              </div>
            ) : (
              <button 
                onClick={onOpenAuth}
                className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all border border-slate-600"
              >
                <LogIn size={16} />
                Logowanie
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className="md:hidden border-t border-slate-700 flex justify-around p-2 bg-slate-900/50">
        <button onClick={() => onNavigate('ANALYSIS')} className={`text-xs p-2 ${currentView === 'ANALYSIS' ? 'text-white' : 'text-slate-500'}`}>Analiza</button>
        <button onClick={() => onNavigate('MARKETS')} className={`text-xs p-2 ${currentView === 'MARKETS' ? 'text-white' : 'text-slate-500'}`}>Rynki</button>
        <button onClick={() => onNavigate('EDUCATION')} className={`text-xs p-2 ${currentView === 'EDUCATION' ? 'text-white' : 'text-slate-500'}`}>Edukacja</button>
      </div>
    </nav>
  );
};

export default Navbar;