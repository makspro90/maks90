import React from 'react';
import { TrendingUp, TrendingDown, Activity, DollarSign } from 'lucide-react';

const MarketsView: React.FC = () => {
  // Simulated Data
  const markets = [
    { symbol: 'EUR/USD', price: '1.0845', change: '+0.32%', sentiment: 'BULLISH', type: 'Forex' },
    { symbol: 'GBP/USD', price: '1.2670', change: '-0.15%', sentiment: 'NEUTRAL', type: 'Forex' },
    { symbol: 'USD/JPY', price: '150.20', change: '+0.55%', sentiment: 'BULLISH', type: 'Forex' },
    { symbol: 'BTC/USD', price: '64,230', change: '+2.10%', sentiment: 'BULLISH', type: 'Crypto' },
    { symbol: 'ETH/USD', price: '3,450', change: '-0.80%', sentiment: 'BEARISH', type: 'Crypto' },
    { symbol: 'XAU/USD', price: '2,035', change: '+0.12%', sentiment: 'NEUTRAL', type: 'Commodity' },
    { symbol: 'SPX500', price: '5,080', change: '+1.15%', sentiment: 'BULLISH', type: 'Index' },
    { symbol: 'USD/PLN', price: '3.9500', change: '-0.25%', sentiment: 'BEARISH', type: 'Forex' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-white">Rynek na Żywo</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Szybki podgląd najpopularniejszych aktywów. Nasze AI ciągle skanuje te rynki w poszukiwaniu anomalii cenowych.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {markets.map((asset, index) => (
          <div key={index} className="bg-brand-card border border-slate-700 rounded-xl p-4 hover:border-brand-accent transition-all cursor-default group">
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{asset.type}</span>
                <h3 className="text-lg font-bold text-white">{asset.symbol}</h3>
              </div>
              <div className={`p-2 rounded-lg ${asset.change.startsWith('+') ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                {asset.change.startsWith('+') ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
              </div>
            </div>
            
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-mono text-white">{asset.price}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                asset.change.startsWith('+') ? 'text-emerald-400' : 'text-red-400'
              }`}>
                {asset.change}
              </span>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-700/50 flex justify-between items-center">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Activity size={12} /> Sentyment AI
              </span>
              <span className={`text-xs font-bold px-2 py-1 rounded border ${
                asset.sentiment === 'BULLISH' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' :
                asset.sentiment === 'BEARISH' ? 'border-red-500/30 text-red-400 bg-red-500/10' :
                'border-yellow-500/30 text-yellow-400 bg-yellow-500/10'
              }`}>
                {asset.sentiment}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-indigo-900/50 to-brand-card p-8 rounded-2xl border border-indigo-500/30 text-center relative overflow-hidden">
        <div className="relative z-10">
          <DollarSign className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">Chcesz głębszej analizy?</h3>
          <p className="text-slate-300 mb-6">
            To tylko podgląd. Wgraj zrzut ekranu swojego wykresu w zakładce <strong>Analiza</strong>, aby otrzymać pełny raport AI.
          </p>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      </div>
    </div>
  );
};

export default MarketsView;