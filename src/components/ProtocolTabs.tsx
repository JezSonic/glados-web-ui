import React from "react";

interface ProtocolTabsProps {
  activeTab: 'voice' | 'chat';
  setActiveTab: (tab: 'voice' | 'chat') => void;
}

export const ProtocolTabs = ({ activeTab, setActiveTab }: ProtocolTabsProps) => (
  <div className="flex border-b border-aperture-gray/20">
    <button 
      onClick={() => setActiveTab('voice')}
      className={`flex-1 py-2 text-[10px] uppercase tracking-widest transition-all ${activeTab === 'voice' ? 'bg-aperture-orange/20 text-aperture-orange font-bold' : 'text-aperture-gray hover:bg-aperture-gray/5 cursor-pointer'}`}
    >
      [ 01. Voice Protocol ]
    </button>
    <button 
      onClick={() => setActiveTab('chat')}
      className={`flex-1 py-2 text-[10px] uppercase tracking-widest transition-all ${activeTab === 'chat' ? 'bg-aperture-orange/20 text-aperture-orange font-bold' : 'text-aperture-gray hover:bg-aperture-gray/5 cursor-pointer'}`}
    >
      [ 02. Neural Conversation ]
    </button>
  </div>
);
