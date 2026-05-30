import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVolumeHigh, faVolumeLow, faVolumeMedium, faVolumeOff, faVolumeMute } from "@fortawesome/free-solid-svg-icons";

interface VolumeSliderProps {
  volume: number;
  setVolume: (value: number) => void;
}

export const VolumeSlider = ({ volume, setVolume }: VolumeSliderProps) => {
  const [lastVolume, setLastVolume] = useState(0.5);
  const bars = 10;
  const activeBars = Math.ceil(volume * bars);
  
  const toggleMute = () => {
    if (volume > 0) {
      setLastVolume(volume);
      setVolume(0);
    } else {
      setVolume(lastVolume || 0.5);
    }
  };

  const getVolumeIcon = () => {
    if (volume === 0) return faVolumeMute;
    if (volume < 0.1) return faVolumeOff;
    if (volume < 0.35) return faVolumeLow;
    if (volume < 0.7) return faVolumeMedium;
    return faVolumeHigh;
  };
  
  return (
    <div className="flex items-center gap-1 sm:gap-3 font-terminal group/slider">
      <button 
        onClick={toggleMute}
        className="cursor-pointer hover:scale-110 transition-transform active:scale-95"
        title={volume === 0 ? "Unmute" : "Mute"}
      >
        <FontAwesomeIcon 
          icon={getVolumeIcon()} 
          className={`text-[8px] sm:text-[10px] transition-colors ${volume === 0 ? 'text-red-500/70' : 'text-aperture-orange'}`} 
        />
      </button>
      
      <div className="relative flex items-center">
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className="flex gap-0.5 items-center scale-75 sm:scale-100 origin-left">
          <span className="text-[10px] text-aperture-orange/60">[</span>
          {[...Array(bars)].map((_, i) => (
            <span
              key={i}
              className={`text-[10px] transition-all duration-200 ${
                i < activeBars 
                  ? "text-aperture-orange glow shadow-[0_0_8px_rgba(247,148,30,0.4)]" 
                  : "text-aperture-gray/30"
              }`}
            >
              {i < activeBars ? "█" : "░"}
            </span>
          ))}
          <span className="text-[10px] text-aperture-orange/60">]</span>
        </div>
        <span className={`ml-0 sm:ml-2 text-[8px] sm:text-[9px] w-6 sm:w-8 transition-colors ${volume === 0 ? 'text-red-500/50' : 'text-white/70'}`}>
          {Math.round(volume * 100)}%
        </span>
      </div>
    </div>
  );
};
