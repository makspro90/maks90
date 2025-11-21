import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the Data URI prefix (e.g., "data:image/png;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const analyzeChartImage = async (file: File): Promise<AnalysisResult> => {
  const base64Data = await fileToBase64(file);

  const prompt = `
    Jesteś ekspertem finansowym i starszym traderem (Forex, Krypto, Giełda).
    Przeanalizuj załączony obraz wykresu bardzo szczegółowo.
    
    Zidentyfikuj:
    1. Prawdopodobny active (Symbol) i interwał czasowy (Timeframe).
    2. Obecny sentyment rynku (BULLISH/BEARISH/NEUTRAL).
    3. Kluczowe formacje techniczne (Flagi, RGR, Objęcia itp.).
    4. Krytyczne poziomy Wsparcia i Oporu.
    5. Interpretację widocznych wskaźników (RSI, MACD, Średnie kroczące).
    6. Konkretny sygnał transakcyjny (BUY, SELL, HOLD, WAIT).
    7. Pewność analizy (0-100) na podstawie czytelności układu.
    8. Krótką strategię lub poradę w języku POLSKIM.
    9. Szczegółowe uzasadnienie (reasoning) w języku POLSKIM.

    Zwróć odpowiedź w ścisłym formacie JSON pasującym do podanego schematu.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: file.type,
            data: base64Data
          }
        },
        {
          text: prompt
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          symbol: { type: Type.STRING, description: "The asset symbol e.g., EUR/USD, BTC/USD" },
          sentiment: { type: Type.STRING, enum: ["BULLISH", "BEARISH", "NEUTRAL"] },
          signal: { type: Type.STRING, enum: ["BUY", "SELL", "HOLD", "WAIT"] },
          confidence: { type: Type.INTEGER, description: "Confidence score 0-100" },
          timeframe: { type: Type.STRING, description: "Estimated timeframe e.g., H4, D1" },
          patterns: { type: Type.ARRAY, items: { type: Type.STRING } },
          supportLevels: { type: Type.ARRAY, items: { type: Type.STRING } },
          resistanceLevels: { type: Type.ARRAY, items: { type: Type.STRING } },
          indicators: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                interpretation: { type: Type.STRING }
              }
            }
          },
          strategy: { type: Type.STRING, description: "Actionable trading plan in Polish" },
          reasoning: { type: Type.STRING, description: "Detailed explanation of the analysis in Polish" }
        },
        required: ["sentiment", "signal", "confidence", "reasoning", "strategy", "patterns"]
      }
    }
  });

  if (!response.text) {
    throw new Error("Nie udało się wygenerować analizy.");
  }

  return JSON.parse(response.text) as AnalysisResult;
};