import React from "react";
import { Message } from "@/types/chat";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";

interface ChatMessageProps {
  msg: Message;
  index: number;
  isLast?: boolean;
}

export const ChatMessage = ({ msg, index, isLast }: ChatMessageProps) => (
  <div key={msg.id || index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
    <div className={`max-w-[85%] ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
      <div className={`flex items-center gap-2 mb-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
        {msg.role === 'glados' && <span className="w-4 h-0.5 bg-aperture-orange"></span>}
        <span className={`text-[10px] uppercase tracking-[0.4em] font-bold ${msg.role === 'user' ? 'text-cyan-400' : 'text-aperture-orange'}`}>
          {msg.role === 'user' ? 'SUBJECT_ID_1729' : 'GLaDOS_v3.11'}
        </span>
        {msg.role === 'user' && <span className="w-4 h-0.5 bg-cyan-400"></span>}
      </div>
      <p className={`text-sm sm:text-base md:text-lg leading-relaxed ${msg.role === 'user' ? 'text-cyan-50 shadow-cyan-500/50' : 'text-aperture-orange glow'} whitespace-pre-wrap ${msg.text.includes('.,-:;//;:=,') ? 'text-[6px] sm:text-[10px] md:text-xs leading-[1.1] font-mono overflow-x-auto scrollbar-hide' : ''}`}>
        {msg.role === 'user' && <span className="text-cyan-400 mr-2">SUB:</span>}
        {msg.text}
      </p>
      {isLast && msg.audioUrl && msg.isFinished && (
        <div className="mt-4 flex justify-start">
          <a 
            href={msg.audioUrl} 
            download={`glados_response_${msg.id}.wav`}
            className="flex items-center justify-center gap-3 px-4 py-2 bg-aperture-orange/10 border border-aperture-orange/30 text-aperture-orange hover:bg-aperture-orange hover:text-black transition-all cursor-pointer group/dl"
            title="Download Audio Response"
          >
            <FontAwesomeIcon icon={faDownload} className="text-base group-hover/dl:scale-110 transition-transform" />
            <span className="mt-0.5 text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center justify-center">Download Audio Transmission</span>
          </a>
        </div>
      )}
    </div>
  </div>
);
