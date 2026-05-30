import React from "react";
import { VolumeSlider } from "./VolumeSlider";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear } from "@fortawesome/free-solid-svg-icons";

interface TerminalHeaderProps {
  volume: number;
  setVolume: (value: number) => void;
  onOpenSettings: () => void;
}

export const TerminalHeader = ({ volume, setVolume, onOpenSettings }: TerminalHeaderProps) => (
  <div className="bg-aperture-gray/10 p-2 sm:p-3 flex items-center justify-between">
    <div className="flex items-center gap-1 sm:gap-3">
      <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center bg-black rounded-full text-aperture-orange border border-aperture-orange/30">
        <span className="text-[10px] sm:text-xs font-bold">@</span>
      </div>
      <div className="flex flex-col">
        <span className="text-[8px] sm:text-xs uppercase font-bold text-white tracking-widest leading-none">Aperture Science</span>
        <span className="text-[7px] sm:text-[10px] uppercase text-aperture-orange tracking-[0.1em] sm:tracking-[0.2em]">Enrichment Center OS v3.11</span>
      </div>
    </div>
    
    <div className="flex items-center gap-3 sm:gap-6">
      <div className="block">
        <VolumeSlider volume={volume} setVolume={setVolume} />
      </div>
      
      <div className="flex items-center gap-2 sm:gap-6 text-[10px] text-white/50 uppercase tracking-widest">
        <button 
          onClick={onOpenSettings}
          className="flex items-center gap-1 sm:gap-2 text-white/70 hover:text-aperture-orange transition-colors cursor-pointer group"
        >
          <FontAwesomeIcon icon={faGear} className="group-hover:rotate-90 transition-transform duration-500 text-xs sm:text-xs" />
          <span className="hidden xs:inline text-[8px] sm:text-[10px]">Settings</span>
        </button>
        
        <div className="hidden md:flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span>Core: [ ONLINE ]</span>
        </div>
        
        <span className="hidden lg:inline">Memory: [ OK ]</span>
      </div>
    </div>
  </div>
);
