import React from "react";

interface ChatInputProps {
  input: string;
  setInput: (value: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

export const ChatInput = ({ input, setInput, handleSubmit, isLoading }: ChatInputProps) => {
  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <form onSubmit={handleSubmit} className="p-3 sm:p-8 bg-black/50 flex flex-col gap-1 sm:gap-2 relative z-40">
      <div className="flex items-center gap-4">
        <span className="text-aperture-orange font-bold text-lg animate-pulse">&gt;</span>
        <div className="flex-1 relative flex items-center overflow-hidden">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="AWAITING COMMAND..."
            className="absolute inset-0 w-full bg-transparent border-none outline-none text-white text-lg placeholder:text-aperture-gray/50 tracking-widest z-10 caret-transparent"
            autoFocus
          />
          <div className="flex items-center pointer-events-none whitespace-pre text-lg tracking-widest min-h-6">
            <span className="text-transparent">{input}</span>
            {isFocused && (
              <div className="w-2.5 h-5 bg-aperture-orange cursor-blink shadow-[0_0_8px_rgba(247,148,30,0.6)]"></div>
            )}
          </div>
        </div>
        <button 
          type="submit"
          disabled={isLoading}
          className={`text-aperture-orange transition-all px-4 py-1 border border-aperture-orange/30 font-bold text-xs hover:bg-aperture-orange hover:text-black ${isLoading ? 'opacity-20' : 'cursor-pointer'}`}
        >
          [ SEND ]
        </button>
      </div>
      <div className="flex justify-between text-[10px] text-aperture-gray uppercase tracking-widest mt-2">
        <span>Input status: [ ONLINE ]</span>
        <span>Subject ID: #1729 [ ACTIVE ]</span>
      </div>
    </form>
  );
};
