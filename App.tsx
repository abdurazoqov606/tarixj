
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GameState, Question } from './types.ts';
import { questions } from './data/questions.ts';
import Wheel from './components/Wheel.tsx';
import QuizCard from './components/QuizCard.tsx';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [usedIndices, setUsedIndices] = useState<number[]>([]);
  const [isFlashing, setIsFlashing] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const audioUrl = "https://raw.githubusercontent.com/abdurazoqov606/Kerakmas1/main/musiqa.mp3";
    const audio = new Audio(audioUrl);
    audio.loop = true;
    audioRef.current = audio;

    return () => {
      audio.pause();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleSpin = useCallback(() => {
    if (gameState === GameState.SPINNING) return;

    setGameState(GameState.SPINNING);
    setCurrentQuestion(null);

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    }

    const minTime = 15000;
    const maxTime = 30000;
    const duration = Math.floor(Math.random() * (maxTime - minTime + 1) + minTime);

    timerRef.current = setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.pause();
      }

      setIsFlashing(true);
      setTimeout(() => setIsFlashing(false), 500);

      const availableIndices = questions
        .map((_, i) => i)
        .filter(i => !usedIndices.includes(i));

      if (availableIndices.length === 0) {
        setGameState(GameState.FINISHED);
      } else {
        const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
        setCurrentQuestion(questions[randomIndex]);
        setUsedIndices(prev => [...prev, randomIndex]);
        setGameState(GameState.QUESTION);
      }
    }, duration);
  }, [gameState, usedIndices]);

  const handleReset = () => {
    setUsedIndices([]);
    setGameState(GameState.IDLE);
    setCurrentQuestion(null);
  };

  const handleBack = () => {
    setGameState(GameState.IDLE);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden flex flex-col items-center justify-center p-4">
      {isFlashing && <div className="flash-active"></div>}

      <div className="absolute top-0 left-0 w-full h-full opacity-70 pointer-events-none">
        <div className={`absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-amber-600 rounded-full blur-[220px] transition-all duration-1000 ${gameState === GameState.SPINNING ? 'scale-125 opacity-100 animate-pulse' : 'opacity-40'}`}></div>
        <div className={`absolute bottom-[-10%] left-[-10%] w-[700px] h-[700px] bg-rose-700 rounded-full blur-[200px] transition-all duration-1000 ${gameState === GameState.SPINNING ? 'scale-125 opacity-100 animate-pulse' : 'opacity-40'}`}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-900/20 rounded-full blur-[300px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">
        {gameState === GameState.IDLE && (
          <div className="text-center space-y-20 animate-fadeIn">
            <h1 className="text-7xl md:text-[10rem] font-cinzel gold-text font-black mb-4 drop-shadow-[0_0_50px_rgba(245,158,11,0.8)] tracking-tighter leading-none">
              TARIX
            </h1>
            <div className="space-y-6">
              <p className="text-3xl md:text-5xl text-amber-200 font-black uppercase tracking-[0.6em] animate-pulse">
                CHARXPALAGI
              </p>
              <div className="h-2 w-64 mx-auto bg-gradient-to-r from-transparent via-amber-500 to-transparent shadow-[0_0_20px_#f59e0b]"></div>
            </div>
            
            <button 
              onClick={handleSpin}
              className="group relative px-24 py-10 bg-gradient-to-tr from-amber-500 via-orange-600 to-rose-600 rounded-[2rem] font-black text-4xl transition-all duration-500 transform hover:scale-110 active:scale-90 shadow-[0_0_100px_rgba(245,158,11,0.6)] border-t-8 border-amber-200/50"
            >
              <span className="relative z-10 flex items-center gap-4">
                <i className="fa-solid fa-bolt animate-bounce"></i>
                BOSHLASH
                <i className="fa-solid fa-bolt animate-bounce"></i>
              </span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2rem] animate-pulse"></div>
            </button>
          </div>
        )}

        {gameState === GameState.SPINNING && (
          <div className="flex flex-col items-center gap-24 animate-fadeIn">
            <h2 className="text-5xl md:text-8xl font-cinzel animate-neon tracking-[0.4em] font-black uppercase italic text-center leading-tight">
              OMAD <br/> KULSIN!
            </h2>
            <div className="relative scale-110 md:scale-125">
               <div className="absolute inset-[-60px] bg-amber-500/20 rounded-full blur-[100px] animate-pulse"></div>
               <Wheel isSpinning={true} />
            </div>
          </div>
        )}

        {gameState === GameState.QUESTION && currentQuestion && (
          <QuizCard 
            question={currentQuestion} 
            onBack={handleBack} 
            onNext={handleSpin}
            isLast={usedIndices.length === questions.length}
          />
        )}

        {gameState === GameState.FINISHED && (
          <div className="text-center p-20 glass-effect rounded-[5rem] border-[12px] border-amber-500/60 animate-bounceIn">
            <h2 className="text-8xl md:text-[12rem] font-cinzel gold-text mb-12 font-black">TABRIK!</h2>
            <p className="text-4xl text-slate-100 mb-16 font-playfair italic font-bold">40 Savol Fathi Yakunlandi.</p>
            <button 
              onClick={handleReset}
              className="px-24 py-8 bg-amber-500 text-black rounded-full font-black text-3xl hover:bg-white transition-all shadow-[0_0_80px_rgba(255,255,255,0.4)]"
            >
              SARKARDA BO'LIB QAYTISH
            </button>
          </div>
        )}
      </div>

      <footer className="absolute bottom-10 w-full text-center px-4 overflow-hidden py-6">
        <div className="animate-creator px-8 py-2 bg-amber-600/10 rounded-full backdrop-blur-sm">
           <span className="text-4xl md:text-7xl font-cinzel tracking-[0.2em] font-black italic bg-gradient-to-r from-amber-400 via-white to-amber-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_#f59e0b]">
             Abdurazoqov Abbos
           </span>
        </div>
      </footer>
    </div>
  );
};

export default App;
