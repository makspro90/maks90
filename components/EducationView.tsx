import React from 'react';
import { BookOpen, BarChart2, Shield, Brain } from 'lucide-react';

const EducationView: React.FC = () => {
  const articles = [
    {
      title: "Świece Japońskie: Podstawy",
      desc: "Naucz się czytać formacje takie jak Młot, Spadająca Gwiazda czy Objęcie Hossy. To alfabet tradingu.",
      icon: <BarChart2 className="text-blue-400" />,
      level: "Początkujący"
    },
    {
      title: "Zarządzanie Ryzykiem (Risk Management)",
      desc: "Jak nie stracić kapitału? Zasada 1%, ustawianie Stop Loss i obliczanie wielkości pozycji.",
      icon: <Shield className="text-emerald-400" />,
      level: "Średniozaawansowany"
    },
    {
      title: "Psychologia Tradingu",
      desc: "Dlaczego emocje są Twoim największym wrogiem? Jak zachować chłodną głowę podczas spadków.",
      icon: <Brain className="text-purple-400" />,
      level: "Zaawansowany"
    },
    {
      title: "Jak działa AI w Tradingu?",
      desc: "Zrozum jak modele językowe analizują strukturę rynku i wykrywają niewidoczne dla oka wzorce.",
      icon: <BookOpen className="text-brand-accent" />,
      level: "Ogólny"
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-white">Centrum Edukacji</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Trading to nie hazard, to umiejętność. Rozwijaj swoją wiedzę dzięki naszym darmowym poradnikom.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {articles.map((article, idx) => (
          <div key={idx} className="bg-brand-card border border-slate-700 rounded-2xl p-6 hover:bg-slate-800/50 transition-colors cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-700">
                {article.icon}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{article.level}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 hover:text-brand-accent transition-colors">
                  {article.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {article.desc}
                </p>
                <button className="mt-4 text-sm text-brand-accent font-medium hover:underline">
                  Czytaj więcej &rarr;
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 mt-10">
        <h3 className="text-2xl font-bold text-white mb-4">Jak działa aplikacja Pulsifly?</h3>
        <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed">
          <p>
            <strong className="text-white">1. Logowanie i Rejestracja:</strong> Tworząc konto, uzyskujesz dostęp do swojego unikalnego panelu oraz historii analiz. Twój <strong>kod polecający</strong> jest generowany automatycznie – gdy ktoś inny zarejestruje się z Twojego kodu, system przypisuje go do Ciebie.
          </p>
          <p>
            <strong className="text-white">2. Analiza AI:</strong> Wgrywając zdjęcie wykresu, wysyłamy je do potężnego modelu <strong>Google Gemini 2.5 Flash</strong>. AI przetwarza obraz, identyfikuje świece, linie trendu i wskaźniki, a następnie zwraca gotową strategię w języku polskim.
          </p>
          <p>
            <strong className="text-white">3. Panel Partnerski:</strong> Jeśli polecisz aplikację, zarabiasz 10% prowizji (w wersji demo jest to symulowane wirtualną walutą). Panel pozwala śledzić Twoje zarobki i liczbę poleconych osób.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EducationView;