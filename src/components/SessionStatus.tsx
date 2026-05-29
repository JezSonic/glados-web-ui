import React from "react";

export const SessionStatus = () => (
  <div className="bg-cyan-400/5 px-8 py-2 border-b border-cyan-400/10 text-[9px] uppercase tracking-[0.2em] text-cyan-400/70 flex justify-between items-center animate-pulse">
    <div className="flex items-center gap-2">
      <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
      <span>Session: Temporary Volatile Memory</span>
    </div>
    <span>Warning: GLaDOS is optimizing results. Response times may be... significant.</span>
  </div>
);
