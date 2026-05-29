import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleNotch } from "@fortawesome/free-solid-svg-icons";
import { Message } from "@/types/chat";
import { ChatMessage } from "./ChatMessage";

interface ChatAreaProps {
  messages: Message[];
  isLoading: boolean;
  elapsedTime?: number;
  scrollRef: React.RefObject<HTMLDivElement | null>;
}

export const ChatArea = ({ messages, isLoading, elapsedTime, scrollRef }: ChatAreaProps) => {
  return (
    <div 
      ref={scrollRef}
      className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 md:space-y-6 scrollbar-hide"
    >
      {messages.map((msg, i) => (
        <ChatMessage 
          key={msg.id || i} 
          msg={msg} 
          index={i} 
          isLast={i === messages.length - 1} 
        />
      ))}
      {isLoading && (
        <div className="flex justify-start">
          <div className="flex items-center gap-3 text-aperture-orange">
             <FontAwesomeIcon icon={faCircleNotch} spin className="text-xs" />
             <span className="text-xs uppercase tracking-widest animate-pulse">
               Processing response... {elapsedTime !== undefined && elapsedTime > 0 && `[ ${elapsedTime}s ]`}
             </span>
          </div>
        </div>
      )}
    </div>
  );
};
