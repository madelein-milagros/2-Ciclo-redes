
import React from 'react';
import { Checkpoint as CheckpointType } from '../types';
import { COLORS } from '../constants';

interface CheckpointProps {
  checkpoint: CheckpointType;
}

const Checkpoint: React.FC<CheckpointProps> = ({ checkpoint }) => {
  return (
    <div className="w-full max-w-2xl px-8 py-10 rounded-2xl shadow-xl relative overflow-hidden group"
         style={{ backgroundColor: COLORS.checkpointBg, border: `2px solid ${COLORS.accent}` }}>
      {/* Decorative pulse background */}
      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col items-center text-center space-y-4">
        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-inner mb-2 border border-white/30">
          <span className="text-3xl">⬛</span>
        </div>
        
        <h3 className="text-2xl font-bold text-white tracking-tight uppercase">
          {checkpoint.title}
        </h3>
        
        <div className="h-1 w-24 bg-white/30 rounded-full"></div>
        
        <p className="text-white/90 text-lg font-medium leading-relaxed max-w-lg italic">
          “{checkpoint.task}”
        </p>

        <div className="pt-6">
          <span className="px-4 py-2 bg-white/10 border border-white/20 rounded-full text-xs font-bold text-white uppercase tracking-widest">
            Hito alcanzado
          </span>
        </div>
      </div>
    </div>
  );
};

export default Checkpoint;
