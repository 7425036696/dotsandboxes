import React from 'react';
import { GameBoard } from './components/GameBoard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 flex flex-col justify-center relative overflow-hidden">
       {/* Ambient Background Blobs */}
       <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-200/30 rounded-full blur-[100px] opacity-60 mix-blend-multiply animate-blob"></div>
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-200/30 rounded-full blur-[100px] opacity-60 mix-blend-multiply animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-32 left-[20%] w-[60%] h-[60%] bg-purple-200/30 rounded-full blur-[100px] opacity-60 mix-blend-multiply animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        <GameBoard />
      </div>
    </div>
  );
};

export default App;