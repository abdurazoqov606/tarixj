
import React, { useState } from 'react';
import { Question } from '../types';

interface QuizCardProps {
  question: Question;
  onBack: () => void;
  onNext: () => void;
  isLast: boolean;
}

const QuizCard: React.FC<QuizCardProps> = ({ question, onBack, onNext, isLast }) => {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="w-full max-w-3xl glass-effect rounded-[2.5rem] p-10 md:p-16 animate-scaleIn relative overflow-hidden">
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-amber-500 rounded-tl-[2.5rem]"></div>
      <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-amber-500 rounded-br-[2.5rem]"></div>

      <div className="flex justify-between items-center mb-12">
        <span className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-2 rounded-full text-sm font-black uppercase tracking-[0.2em] shadow-lg">
          {question.category}
        </span>
      </div>

      <div className="min-h-[180px] flex items-center justify-center mb-12">
        <h2 className="text-3xl md:text-5xl font-playfair font-bold leading-tight text-center text-white drop-shadow-md">
          {question.question}
        </h2>
      </div>

      <div className="space-y-8">
        {!showAnswer ? (
          <button
            onClick={() => setShowAnswer(true)}
            className="w-full py-6 bg-white/10 hover:bg-white/20 border-4 border-double border-amber-500/50 rounded-2xl text-amber-300 font-black text-2xl transition-all hover:scale-[1.03] active:scale-95 group"
          >
            <span className="group-hover:tracking-widest transition-all">JAVOBNI KO'RISH</span>
          </button>
        ) : (
          <div className="p-8 bg-gradient-to-br from-emerald-600/30 to-teal-800/30 border-2 border-emerald-500/50 rounded-2xl animate-fadeIn shadow-inner">
            <h4 className="text-emerald-400 text-sm font-black uppercase mb-4 tracking-[0.3em]">Haqiqat:</h4>
            <p className="text-2xl md:text-4xl font-black text-white leading-tight">
              {question.answer}
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-6">
          <button
            onClick={onBack}
            className="flex-1 py-5 bg-slate-800/80 hover:bg-slate-700 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 border border-white/10"
          >
            <i className="fa-solid fa-chevron-left"></i> ORQAGA
          </button>
          
          {!isLast && (
            <button
              onClick={onNext}
              className="flex-1 py-5 bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-rose-600/30"
            >
              YANA AYLANISH <i className="fa-solid fa-sync animate-spin-slow"></i>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizCard;
