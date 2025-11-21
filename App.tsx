import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import UploadZone from './components/UploadZone';
import ResultsDashboard from './components/ResultsDashboard';
import AuthModal from './components/AuthModal';
import AffiliatePanel from './components/AffiliatePanel';
import MarketsView from './components/MarketsView';
import EducationView from './components/EducationView';
import SubscriptionModal from './components/SubscriptionModal';
import { analyzeChartImage } from './services/geminiService';
import { AnalysisResult, User, AuthView, AppView, SubscriptionStatus } from './types';
import { AlertCircle, BarChart, PieChart, TrendingUp, Lock } from 'lucide-react';

const App: React.FC = () => {
  // Navigation State
  const [currentView, setCurrentView] = useState<AppView>('ANALYSIS');

  // Analysis State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Auth & User State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authView, setAuthView] = useState<AuthView>('NONE');
  const [showAffiliatePanel, setShowAffiliatePanel] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

  // Mock Database (Load from LocalStorage)
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('pulsifly_users');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist Users whenever they change
  useEffect(() => {
    localStorage.setItem('pulsifly_users', JSON.stringify(users));
  }, [users]);

  // Session Persistence: Check if user is already logged in via localStorage
  useEffect(() => {
    const savedUserId = localStorage.getItem('pulsifly_current_user_id');
    if (savedUserId && users.length > 0) {
      const foundUser = users.find(u => u.id === savedUserId);
      if (foundUser) {
        setCurrentUser(foundUser);
        checkSubscription(foundUser);
      }
    }
  }, []); // Run once on mount (logic inside handles finding user in existing users array)

  // Sync current user state updates back to users array immediately if currentUser changes
  // This handles cases where we update earnings/subscription while logged in
  useEffect(() => {
    if (currentUser) {
      setUsers(prevUsers => prevUsers.map(u => u.id === currentUser.id ? currentUser : u));
    }
  }, [currentUser]);


  // Check Subscription Status
  const checkSubscription = (user: User) => {
    if (user.subscriptionStatus === 'ACTIVE') return;

    const now = new Date();
    const trialEnd = new Date(user.trialEndsAt);

    if (now > trialEnd && user.subscriptionStatus !== 'EXPIRED') {
      const updatedUser = { ...user, subscriptionStatus: 'EXPIRED' as SubscriptionStatus };
      setCurrentUser(updatedUser); // This triggers the effect above to update 'users'
    }
  };

  const updateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    // The effect [currentUser] will handle syncing to 'users' and then 'localStorage'
  };

  // --- Auth Methods ---

  const handleRegister = (email: string, password: string, name: string, referrerCode?: string) => {
    if (users.find(u => u.email === email)) {
      alert("Taki użytkownik już istnieje!");
      return;
    }

    // 7 Days Trial Logic
    const now = new Date();
    const trialEnds = new Date(now.getTime() + (7 * 24 * 60 * 60 * 1000)); // +7 days
    
    const myCode = `PUL-${Math.floor(1000 + Math.random() * 9000)}`;

    const newUser: User = {
      id: Date.now().toString(),
      email,
      password, // Storing password directly for mock purposes
      name,
      referralCode: myCode,
      earnings: 0,
      referralCount: 0,
      referredBy: referrerCode,
      subscriptionStatus: 'TRIAL',
      trialEndsAt: trialEnds.toISOString()
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    localStorage.setItem('pulsifly_current_user_id', newUser.id); // Start Session
    setAuthView('NONE');
    
    // Update Referrer (Simulation)
    if (referrerCode) {
      const referrer = users.find(u => u.referralCode === referrerCode);
      if (referrer) {
        // We need to update the referrer in the users array directly
        setUsers(prev => prev.map(u => {
          if (u.id === referrer.id) return { ...u, referralCount: u.referralCount + 1 };
          return u;
        }));
      }
    }
  };

  const handleLogin = (email: string, password: string) => {
    const user = users.find(u => u.email === email);
    if (user) {
      if (user.password === password) {
        setCurrentUser(user);
        localStorage.setItem('pulsifly_current_user_id', user.id); // Start Session
        setAuthView('NONE');
        checkSubscription(user);
      } else {
        alert("Błędne hasło.");
      }
    } else {
      alert("Użytkownik nie znaleziony. Zarejestruj się!");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('pulsifly_current_user_id'); // End Session
    setCurrentUser(null);
    setAnalysisResult(null);
    setShowAffiliatePanel(false);
    setShowSubscriptionModal(false);
    setCurrentView('ANALYSIS');
  };

  // --- Payment & Earnings Methods ---

  const handleSimulateSale = () => {
    if (!currentUser) return;
    const commission = 10;
    const updatedUser = { ...currentUser, earnings: currentUser.earnings + commission };
    updateUser(updatedUser);
  };

  const handleWithdrawal = (amount: number) => {
    if (!currentUser) return;
    if (currentUser.earnings < amount) {
      alert("Niewystarczające środki!");
      return;
    }
    const updatedUser = { ...currentUser, earnings: currentUser.earnings - amount };
    updateUser(updatedUser);
    alert(`Wypłata zlecona! Kwota ${amount} PLN zostanie przesłana na podane konto.`);
  };

  const handlePaymentSuccess = () => {
    if (!currentUser) return;
    
    const now = new Date();
    const nextMonth = new Date(now.getTime() + (30 * 24 * 60 * 60 * 1000)); // +30 days

    const updatedUser: User = {
      ...currentUser,
      subscriptionStatus: 'ACTIVE',
      subscriptionEndsAt: nextMonth.toISOString()
    };

    updateUser(updatedUser);
    setShowSubscriptionModal(false);
    alert("Płatność przyjęta! Twoje konto Premium jest aktywne.");
  };

  // --- Analysis Methods ---

  const handleFileSelect = async (file: File) => {
    // 1. Check if logged in
    if (!currentUser) {
      setAuthView('LOGIN');
      return;
    }

    // 2. Check Subscription Status
    if (currentUser.subscriptionStatus === 'EXPIRED') {
      setShowSubscriptionModal(true);
      return;
    }

    setError(null);
    setIsAnalyzing(true);
    setShowAffiliatePanel(false);
    
    const objectUrl = URL.createObjectURL(file);
    setImagePreview(objectUrl);

    try {
      const result = await analyzeChartImage(file);
      setAnalysisResult(result);
    } catch (err) {
      console.error("Analysis failed:", err);
      setError("Nie udało się przeanalizować wykresu. Upewnij się, że obraz jest wyraźny.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setImagePreview(null);
    setError(null);
  };

  // --- Render Logic ---

  const renderMainContent = () => {
    if (showAffiliatePanel && currentUser) {
      return (
        <AffiliatePanel 
          user={currentUser} 
          onSimulateSale={handleSimulateSale}
          onWithdraw={handleWithdrawal}
          onClose={() => setShowAffiliatePanel(false)}
        />
      );
    }

    if (currentView === 'MARKETS') return <MarketsView />;
    if (currentView === 'EDUCATION') return <EducationView />;

    // Default: ANALYSIS View
    if (analysisResult) {
      return (
        <ResultsDashboard 
          result={analysisResult} 
          imagePreview={imagePreview} 
          resetAnalysis={handleReset}
        />
      );
    }

    // Analysis Upload View
    return (
      <div className="space-y-16">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-6 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            Handluj Mądrzej z <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-purple-500">Precyzją AI</span>
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            Wgraj dowolny wykres Forex, Krypto lub Akcji. Uzyskaj natychmiastową analizę, rozpoznawanie formacji i sygnały transakcyjne zasilane przez Gemini 2.5.
          </p>
          
          {/* Trial Info Banner */}
          {!currentUser && (
             <div className="inline-flex items-center gap-2 bg-brand-accent/10 text-brand-accent px-4 py-2 rounded-full border border-brand-accent/20 animate-bounce-slow cursor-pointer" onClick={() => setAuthView('REGISTER')}>
                <TrendingUp size={16} />
                <span className="font-semibold text-sm">Zacznij 7-dniowy darmowy okres próbny</span>
             </div>
          )}
        </div>

        {/* Upload Area */}
        <div className="max-w-2xl mx-auto relative z-10">
          {error && (
             <div className="mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-400 text-sm">
               <AlertCircle size={18} />
               {error}
             </div>
          )}

          {/* Expired State Overlay inside Upload Zone area if user is expired but hasn't clicked yet */}
          <div className="relative">
             {currentUser?.subscriptionStatus === 'EXPIRED' && (
               <div className="absolute inset-0 z-20 bg-black/60 backdrop-blur-sm rounded-[20px] flex flex-col items-center justify-center text-center p-6">
                 <Lock className="w-12 h-12 text-slate-400 mb-4" />
                 <h3 className="text-xl font-bold text-white mb-2">Twój okres próbny minął</h3>
                 <button 
                   onClick={() => setShowSubscriptionModal(true)}
                   className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-lg font-bold transition-colors shadow-lg shadow-emerald-600/20"
                 >
                   Odblokuj za 50 PLN
                 </button>
               </div>
             )}
             
             <div className="bg-brand-card p-1 rounded-3xl shadow-2xl shadow-brand-accent/10">
              <div className="bg-brand-dark rounded-[20px] p-2">
                <UploadZone onFileSelect={handleFileSelect} isAnalyzing={isAnalyzing} />
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 pt-10">
          <div className="bg-brand-card/30 p-6 rounded-2xl border border-slate-800 hover:border-brand-accent/30 transition-colors">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4 text-blue-400">
              <BarChart />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Analiza Formacji</h3>
            <p className="text-slate-400 text-sm">
              Automatycznie wykrywa flagi, kliny, RGR i formacje świecowe w kilka sekund.
            </p>
          </div>
          <div className="bg-brand-card/30 p-6 rounded-2xl border border-slate-800 hover:border-brand-accent/30 transition-colors">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4 text-emerald-400">
              <TrendingUp />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Sygnały Transakcyjne</h3>
            <p className="text-slate-400 text-sm">
              Otrzymuj jasne rekomendacje Kupna, Sprzedaży lub Czekania poparte konfluencją wskaźników.
            </p>
          </div>
          <div className="bg-brand-card/30 p-6 rounded-2xl border border-slate-800 hover:border-brand-accent/30 transition-colors">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4 text-purple-400">
              <PieChart />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Ryzyko i Prawdopodobieństwo</h3>
            <p className="text-slate-400 text-sm">
              Zrozum poziom pewności każdego setupu zanim wejdziesz na rynek.
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-brand-dark text-slate-100 pb-20 font-sans">
      <Navbar 
        currentUser={currentUser}
        currentView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          setShowAffiliatePanel(false);
          setAnalysisResult(null);
        }}
        onOpenAuth={() => setAuthView('LOGIN')}
        onOpenProfile={() => { setShowAffiliatePanel(true); }}
        onOpenSubscribe={() => setShowSubscriptionModal(true)}
        onLogout={handleLogout}
      />

      <AuthModal 
        isOpen={authView !== 'NONE'}
        view={authView === 'REGISTER' ? 'REGISTER' : 'LOGIN'}
        onClose={() => setAuthView('NONE')}
        onSwitchView={(v) => setAuthView(v)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />

      {currentUser && (
        <SubscriptionModal 
          isOpen={showSubscriptionModal}
          onClose={() => setShowSubscriptionModal(false)}
          onSuccess={handlePaymentSuccess}
          user={currentUser}
        />
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {renderMainContent()}
      </main>
    </div>
  );
};

export default App;