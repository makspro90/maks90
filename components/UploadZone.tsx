import React, { useCallback } from 'react';
import { UploadCloud, Image as ImageIcon, FileInput } from 'lucide-react';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  isAnalyzing: boolean;
}

const UploadZone: React.FC<UploadZoneProps> = ({ onFileSelect, isAnalyzing }) => {
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  }, [onFileSelect]);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="w-full">
      <div 
        className={`
          relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all duration-300 ease-in-out
          ${isAnalyzing ? 'border-brand-accent/30 bg-brand-card/50 cursor-wait' : 'border-slate-600 hover:border-brand-accent hover:bg-slate-800/50 cursor-pointer'}
          group
        `}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          disabled={isAnalyzing}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="p-4 rounded-full bg-slate-800 group-hover:bg-brand-accent/10 transition-colors duration-300">
            {isAnalyzing ? (
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-accent"></div>
            ) : (
              <UploadCloud className="h-10 w-10 text-brand-accent" />
            )}
          </div>
          
          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-white group-hover:text-brand-accent transition-colors">
              {isAnalyzing ? 'Analiza Danych Rynkowych...' : 'Wgraj Wykres Tradingowy'}
            </h3>
            <p className="text-slate-400 text-sm max-w-xs mx-auto">
              Przeciągnij i upuść lub kliknij, aby przesłać. Obsługujemy Forex, Krypto i Akcje.
            </p>
          </div>

          {!isAnalyzing && (
            <div className="flex gap-4 mt-4 text-xs text-slate-500">
              <span className="flex items-center gap-1"><ImageIcon size={12}/> PNG, JPG, WEBP</span>
              <span className="flex items-center gap-1"><FileInput size={12}/> Max 10MB</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadZone;