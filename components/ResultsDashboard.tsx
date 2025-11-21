import React from 'react';
import { AnalysisResult, TradeSignal, Sentiment } from '../types';
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Minus, Target, ShieldAlert, Layers, Zap } from 'lucide-react';

interface ResultsDashboardProps {
  result: AnalysisResult;
  imagePreview: string | null;
  resetAnalysis: () => void;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result, imagePreview, resetAnalysis }) => {
  
  const getSentimentColor = (sentiment: Sentiment) => {
    switch (sentiment) {
      case Sentiment.BULLISH: return '#10b981'; // Emerald 500
      case Sentiment.BEARISH: return '#ef4444'; // Red 500
      default: return '#fbbf24'; // Amber 400
    }
  };

  const getSignalBadge = (signal: TradeSignal) => {
    const baseClass = "px-4 py-2 rounded-lg font-bold text-lg flex items-center gap-2 shadow-lg";
    switch (signal) {
      case TradeSignal.BUY:
        return <div className={`${baseClass} bg-emerald-500/20 text-emerald-400 border border-emerald-500/50`}><ArrowUpRight /> SYGNAŁ KUPNA (BUY)</div>;
      case TradeSignal.SELL:
        return <div className={`${baseClass} bg-red-500/20 text-red-400 border border-red-500/50`}><ArrowDownRight /> SYGNAŁ SPRZEDAŻY (SELL)</div>;
      default:
        return <div className={`${baseClass} bg-slate-600/20 text-slate-300 border border-slate-600/50`}><Minus /> CZEKAJ / NEUTRALNY</div>;
    }
  };

  const confidenceData = [
    { name: 'Confidence', value: result.confidence, fill: getSentimentColor(result.sentiment) }
  ];

  return (
    <div className="animate-fade-in space-y-6">
      {/* Top Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-700 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
             {result.symbol || 'Nieznany Walor'} 
             <span className="text-xs font-normal px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">{result.timeframe || 'TF N/A'}</span>
          </h2>
          <p className="text-slate-400 text-sm">Analiza AI zasilana przez Gemini 2.5 Flash</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={resetAnalysis}
            className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
          >
            Analizuj Nowy Wykres
          </button>
          {getSignalBadge(result.signal)}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Chart Preview & Confidence */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-brand-card rounded-2xl p-4 border border-slate-700 overflow-hidden">
            <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
              {imagePreview && (
                <img src={imagePreview} alt="Chart" className="w-full h-full object-contain" />
              )}
              <div className="absolute top-2 right-2 bg-black/70 backdrop-blur text-xs text-white px-2 py-1 rounded">
                Oryginał
              </div>
            </div>
          </div>

          <div className="bg-brand-card rounded-2xl p-6 border border-slate-700 relative">
            <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">Pewność AI</h3>
            <div className="h-48 w-full flex items-center justify-center relative">
               <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart 
                  cx="50%" 
                  cy="50%" 
                  innerRadius="60%" 
                  outerRadius="100%" 
                  barSize={15} 
                  data={confidenceData} 
                  startAngle={180} 
                  endAngle={0}
                >
                  <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                  <RadialBar
                    background
                    dataKey="value"
                    cornerRadius={30}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                <span className="text-4xl font-bold text-white">{result.confidence}%</span>
                <span className="text-xs text-slate-500">Prawdopodobieństwo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Analysis */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Reasoning Card */}
          <div className="bg-gradient-to-br from-brand-card to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-xl">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-brand-accent/10">
                <Zap className="text-brand-accent h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Analiza Strategiczna AI</h3>
                <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                  {result.reasoning}
                </p>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-700/50 grid md:grid-cols-2 gap-4">
               <div className="bg-slate-800/50 p-4 rounded-xl">
                 <h4 className="text-emerald-400 text-sm font-bold mb-2 uppercase flex items-center gap-2">
                   <Layers size={14}/> Plan Działania
                 </h4>
                 <p className="text-white text-sm">{result.strategy}</p>
               </div>
               <div className="bg-slate-800/50 p-4 rounded-xl">
                  <h4 className="text-blue-400 text-sm font-bold mb-2 uppercase flex items-center gap-2">
                    <Target size={14}/> Kluczowe Wskaźniki
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {result.indicators?.map((ind, i) => (
                      <span key={i} className="text-xs bg-slate-700 text-slate-200 px-2 py-1 rounded border border-slate-600">
                        {ind.name}
                      </span>
                    ))}
                  </div>
               </div>
            </div>
          </div>

          {/* Levels & Patterns Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Support / Resistance */}
            <div className="bg-brand-card rounded-2xl p-6 border border-slate-700">
              <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-2">
                <Layers size={16} /> Kluczowe Poziomy
              </h3>
              
              <div className="space-y-4">
                <div>
                  <span className="text-xs text-red-400 font-bold block mb-2">OPÓR (Strefa Sprzedaży)</span>
                  <div className="flex flex-wrap gap-2">
                    {result.resistanceLevels?.length > 0 ? result.resistanceLevels.map((lvl, i) => (
                      <span key={i} className="px-3 py-1 rounded-md bg-red-500/10 text-red-400 border border-red-500/20 text-sm font-mono">
                        {lvl}
                      </span>
                    )) : <span className="text-slate-600 text-sm">Nie wykryto</span>}
                  </div>
                </div>
                
                <div className="h-px bg-slate-700 w-full my-2"></div>

                <div>
                  <span className="text-xs text-emerald-400 font-bold block mb-2">WSPARCIE (Strefa Kupna)</span>
                  <div className="flex flex-wrap gap-2">
                    {result.supportLevels?.length > 0 ? result.supportLevels.map((lvl, i) => (
                      <span key={i} className="px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-sm font-mono">
                        {lvl}
                      </span>
                    )) : <span className="text-slate-600 text-sm">Nie wykryto</span>}
                  </div>
                </div>
              </div>
            </div>

            {/* Patterns Detected */}
            <div className="bg-brand-card rounded-2xl p-6 border border-slate-700">
               <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-2">
                <ShieldAlert size={16} /> Wykryte Formacje
              </h3>
              <ul className="space-y-2">
                {result.patterns?.length > 0 ? result.patterns.map((pattern, i) => (
                  <li key={i} className="flex items-center gap-3 p-2 rounded-lg bg-slate-800/50 border border-slate-700/50">
                    <div className="h-2 w-2 rounded-full bg-brand-accent"></div>
                    <span className="text-slate-200 text-sm">{pattern}</span>
                  </li>
                )) : (
                  <li className="text-slate-500 text-sm italic">Brak wyraźnych formacji.</li>
                )}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;