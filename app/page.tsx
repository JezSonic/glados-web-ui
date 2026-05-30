"use client";

import React from "react";
import { AsciiBar, AsciiSide } from "@/components/AsciiElements";
import { TerminalHeader } from "@/components/TerminalHeader";
import { ChatArea } from "@/components/ChatArea";
import { ChatInput } from "@/components/ChatInput";
import { BackgroundDecoration } from "@/components/BackgroundDecoration";
import { BackendSettings } from "@/components/BackendSettings";
import { ProtocolTabs } from "@/components/ProtocolTabs";
import { SessionStatus } from "@/components/SessionStatus";
import { WarningBar } from "@/components/WarningBar";
import { useGLaDOS } from "@/hooks/useGLaDOS";

export default function Home() {
  const {
    messages,
    activeTab,
    setActiveTab,
    input,
    setInput,
    isLoading,
    elapsedTime,
    volume,
    setVolume,
    isSettingsOpen,
    setIsSettingsOpen,
    backendType,
    setBackendType,
    selfHostedConfig,
    setSelfHostedConfig,
    handleSubmit,
    scrollRef,
    audioRef
  } = useGLaDOS();

  return (
    <div className="h-[var(--viewport-height)] sm:min-h-screen flex items-center justify-center p-0 sm:p-4 bg-[#0a0a0a] relative overflow-hidden font-terminal selection:bg-aperture-orange selection:text-black">
      <BackgroundDecoration />
      <audio ref={audioRef} className="hidden" />
      
      <div className="terminal-container w-full max-w-6xl h-full sm:h-[90vh] flex flex-col bg-black z-20 border-none sm:rounded-lg overflow-hidden relative">
        <div className="vignette"></div>
        <div className="scanline"></div>
        
        <AsciiBar char="=" corner="+" title="Aperture Science Enrichment Center Terminal" />
        
        <div className="flex flex-1 overflow-hidden relative">
          <div className="hidden sm:block">
            <AsciiSide />
          </div>
          
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden border-x border-aperture-gray/20 relative">
            <div className="flex-none">
              <TerminalHeader 
                volume={volume} 
                setVolume={setVolume} 
                onOpenSettings={() => setIsSettingsOpen(true)} 
              />
              <ProtocolTabs activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>

            <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden aperture-scrollbar relative">
              <div className="flex-1 flex flex-col min-h-0">
                {activeTab === 'chat' && <SessionStatus />}

                <AsciiBar 
                  char="-" 
                  corner="+" 
                  title={activeTab === 'voice' ? "Communication Logs" : "Neural Link Established"} 
                />

                <ChatArea 
                  messages={messages} 
                  isLoading={isLoading} 
                  elapsedTime={elapsedTime}
                  scrollRef={scrollRef} 
                />
              </div>
            </div>

            <AsciiBar char="-" corner="+" title="Legal Disclaimer" />

            <WarningBar />

            <AsciiBar char="-" corner="+" title="User Input" />

            <ChatInput 
              input={input} 
              setInput={setInput} 
              handleSubmit={handleSubmit} 
              isLoading={isLoading} 
            />
          </div>
          <div className="hidden sm:block">
            <AsciiSide />
          </div>
        </div>
        
        <AsciiBar char="=" corner="+" />
        
        <BackendSettings 
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          backendType={backendType}
          setBackendType={setBackendType}
          selfHostedConfig={selfHostedConfig}
          setSelfHostedConfig={setSelfHostedConfig}
        />
      </div>
    </div>
  );
}
