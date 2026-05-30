import { faMicrophone, faMessage } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

interface ProtocolTabsProps {
  activeTab: 'voice' | 'chat';
  setActiveTab: (tab: 'voice' | 'chat') => void;
}

export const ProtocolTabs = ({ activeTab, setActiveTab }: ProtocolTabsProps) => (
  <div className="flex border-b border-aperture-gray/20 sticky top-0 bg-black z-30">
    <button 
      onClick={() => setActiveTab('voice')}
      className={`flex-1 py-3 text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${activeTab === 'voice' ? 'bg-aperture-orange/20 text-aperture-orange font-bold border-b-2 border-aperture-orange' : 'text-aperture-gray hover:bg-aperture-gray/5 cursor-pointer border-b-2 border-transparent'}`}
    >
      <FontAwesomeIcon icon={faMicrophone} className={activeTab === 'voice' ? 'animate-pulse' : ''} />
      <span>[ 01. Text to speech ]</span>
    </button>
    <button 
      onClick={() => setActiveTab('chat')}
      className={`flex-1 py-3 text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${activeTab === 'chat' ? 'bg-aperture-orange/20 text-aperture-orange font-bold border-b-2 border-aperture-orange' : 'text-aperture-gray hover:bg-aperture-gray/5 cursor-pointer border-b-2 border-transparent'}`}
    >
      <FontAwesomeIcon icon={faMessage} />
      <span>[ 02. Chat ]</span>
    </button>
  </div>
);
