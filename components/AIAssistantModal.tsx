import React from 'react';
import { Loader2, Sparkles, X, Check, Copy, AlertCircle } from 'lucide-react';
import { AnalysisResult } from '../types';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  onConfirm?: (text: string) => void;
  isLoading: boolean;
  generatedContent: string | null;
  analysisResult?: AnalysisResult | null;
  error?: string | null;
  mode?: 'generate' | 'analyze';
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  title,
  onConfirm,
  isLoading,
  generatedContent,
  analysisResult,
  error,
  mode = 'generate'
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border border-stone-200 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-orange-600 px-6 py-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-semibold text-lg">{title}</h3>
          </div>
          <button onClick={onClose} className="hover:bg-orange-700 p-1 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4 text-stone-500">
              <Loader2 className="w-8 h-8 animate-spin text-orange-600" />
              <p>Gemini is working...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                 <p className="font-medium">Error</p>
                 <p className="text-sm">{error}</p>
              </div>
            </div>
          ) : mode === 'analyze' && analysisResult ? (
            <div className="space-y-6">
               <div className="flex items-center justify-between bg-stone-50 p-4 rounded-lg border border-stone-200">
                   <span className="text-stone-700 font-semibold">Match / ATS Score</span>
                   <div className={`text-2xl font-bold ${analysisResult.score > 80 ? 'text-green-600' : analysisResult.score > 50 ? 'text-orange-500' : 'text-red-500'}`}>
                       {analysisResult.score}/100
                   </div>
               </div>
               <div>
                   <h4 className="font-medium text-stone-900 mb-2">Recommendations & Feedback</h4>
                   <ul className="space-y-2">
                       {analysisResult.feedback.map((item, idx) => (
                           <li key={idx} className="flex items-start gap-2 text-sm text-stone-700 bg-orange-50 p-3 rounded border border-orange-100">
                               <span className="text-orange-500 mt-0.5">•</span>
                               {item}
                           </li>
                       ))}
                   </ul>
               </div>
            </div>
          ) : generatedContent ? (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-stone-700">Generated Content:</label>
              <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg text-stone-800 text-sm leading-relaxed whitespace-pre-wrap">
                {generatedContent}
              </div>
            </div>
          ) : (
             <div className="py-8 text-center text-stone-500">
                Ready to process.
             </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-stone-50 px-6 py-4 flex justify-end gap-3 border-t border-stone-200">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-200 rounded-lg transition-colors"
          >
            {mode === 'analyze' ? 'Close' : 'Cancel'}
          </button>
          {mode === 'generate' && generatedContent && !isLoading && onConfirm && (
            <button
              onClick={() => onConfirm(generatedContent)}
              className="px-4 py-2 text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 rounded-lg shadow-sm flex items-center gap-2 transition-all"
            >
              <Check className="w-4 h-4" />
              Use This
            </button>
          )}
        </div>
      </div>
    </div>
  );
};