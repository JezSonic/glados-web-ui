import React from 'react';
import { BackendType, SelfHostedConfig } from '@/types/chat';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import { AsciiBar } from './AsciiElements';

interface BackendSettingsProps {
  isOpen: boolean;
  onClose: () => void;
  backendType: BackendType;
  setBackendType: (type: BackendType) => void;
  selfHostedConfig: SelfHostedConfig;
  setSelfHostedConfig: (config: SelfHostedConfig) => void;
}

export const BackendSettings = ({
  isOpen,
  onClose,
  backendType,
  setBackendType,
  selfHostedConfig,
  setSelfHostedConfig
}: BackendSettingsProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90">
      <div className="w-full max-w-lg bg-black border border-aperture-gray flex flex-col relative overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)]">
        {/* Retro scanline effect for settings */}
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-size-[100%_2px,3px_100%]"></div>
        
        <AsciiBar char="=" corner="+" title="System Configuration" />
        
        <div className="p-6 space-y-6 relative z-10">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h2 className="text-aperture-orange text-xl uppercase tracking-[0.2em] font-bold glow">Backend_Selector</h2>
              <p className="text-[10px] text-aperture-gray uppercase tracking-widest mt-1">Select LLM execution environment</p>
            </div>
            <button onClick={onClose} className="text-aperture-gray hover:text-aperture-orange transition-colors cursor-pointer p-1">
              <span className="text-xs uppercase">[ Close ]</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setBackendType('hosted')}
              className={`flex-1 py-3 border transition-all uppercase text-xs tracking-widest font-bold cursor-pointer relative ${
                backendType === 'hosted'
                  ? 'border-aperture-orange bg-aperture-orange/20 text-aperture-orange shadow-[0_0_15px_rgba(247,148,30,0.2)]'
                  : 'border-aperture-gray text-aperture-gray hover:border-aperture-orange/50 hover:text-aperture-orange/50'
              }`}
            >
              {backendType === 'hosted' && <span className="absolute left-2">&gt;</span>}
              01. Hosted_Cloud
            </button>
            <button
              onClick={() => setBackendType('self-hosted')}
              className={`flex-1 py-3 border transition-all uppercase text-xs tracking-widest font-bold cursor-pointer relative ${
                backendType === 'self-hosted'
                  ? 'border-aperture-orange bg-aperture-orange/20 text-aperture-orange shadow-[0_0_15px_rgba(247,148,30,0.2)]'
                  : 'border-aperture-gray text-aperture-gray hover:border-aperture-orange/50 hover:text-aperture-orange/50'
              }`}
            >
              {backendType === 'self-hosted' && <span className="absolute left-2">&gt;</span>}
              02. Self_Hosted_Node
            </button>
          </div>

          <div className="border-t border-aperture-gray/30 pt-6">
            {backendType === 'self-hosted' ? (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="bg-aperture-orange/5 border border-aperture-orange/20 p-4 text-[10px] text-aperture-orange/70 leading-relaxed">
                  <p className="mb-2 uppercase font-bold text-aperture-orange/90 underline">Manual_Installation_Required</p>
                  <p>
                    1. CLONE: <a href="https://github.com/JezSonic/GLaDOS" target="_blank" rel="noopener noreferrer" className="underline hover:text-white inline-flex items-center gap-1">GITHUB.COM/JEZSONIC/GLADOS <FontAwesomeIcon icon={faExternalLinkAlt} size="xs" /></a>
                  </p>
                  <p className="mt-2 opacity-60 italic">
                    Note: Custom fork of dnhkng/GLaDOS optimization core.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="sm:col-span-1 space-y-2">
                    <label className="text-[10px] uppercase text-aperture-gray font-bold tracking-wider">Protocol</label>
                    <select
                      value={selfHostedConfig.protocol}
                      onChange={(e) => {
                        const newProtocol = e.target.value;
                        setSelfHostedConfig({ ...selfHostedConfig, protocol: newProtocol });
                      }}
                      className="w-full bg-black border border-aperture-gray text-aperture-orange text-xs p-2 outline-none focus:border-aperture-orange appearance-none cursor-pointer"
                    >
                      {selfHostedConfig.useWebSocket ? (
                        <>
                          <option value="ws">WS</option>
                          <option value="wss">WSS</option>
                        </>
                      ) : (
                        <>
                          <option value="http">HTTP</option>
                          <option value="https">HTTPS</option>
                        </>
                      )}
                    </select>
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-[10px] uppercase text-aperture-gray font-bold tracking-wider">Host_Address</label>
                    <input
                      type="text"
                      value={selfHostedConfig.host}
                      onChange={(e) => setSelfHostedConfig({ ...selfHostedConfig, host: e.target.value })}
                      placeholder="localhost"
                      className="w-full bg-black border border-aperture-gray text-aperture-orange text-xs p-2 outline-none focus:border-aperture-orange placeholder:text-aperture-gray/50"
                    />
                  </div>
                  <div className="sm:col-span-1 space-y-2">
                    <label className="text-[10px] uppercase text-aperture-gray font-bold tracking-wider">Port</label>
                    <input
                      type="text"
                      value={selfHostedConfig.port}
                      onChange={(e) => setSelfHostedConfig({ ...selfHostedConfig, port: e.target.value })}
                      placeholder="8000"
                      className="w-full bg-black border border-aperture-gray text-aperture-orange text-xs p-2 outline-none focus:border-aperture-orange placeholder:text-aperture-gray/50"
                    />
                  </div>
                  <div className="sm:col-span-4 flex items-center gap-3 py-2 border-t border-aperture-gray/10 mt-2">
                    <input
                      type="checkbox"
                      id="useWebSocket"
                      checked={!!selfHostedConfig.useWebSocket}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        let newProtocol = selfHostedConfig.protocol;
                        
                        if (checked) {
                          // Switching to WS: map http -> ws, https -> wss
                          if (newProtocol === 'http') newProtocol = 'ws';
                          else if (newProtocol === 'https') newProtocol = 'wss';
                          else if (newProtocol !== 'ws' && newProtocol !== 'wss') newProtocol = 'ws';
                        } else {
                          // Switching to HTTP: map ws -> http, wss -> https
                          if (newProtocol === 'ws') newProtocol = 'http';
                          else if (newProtocol === 'wss') newProtocol = 'https';
                          else if (newProtocol !== 'http' && newProtocol !== 'https') newProtocol = 'http';
                        }
                        
                        setSelfHostedConfig({ 
                          ...selfHostedConfig, 
                          useWebSocket: checked,
                          protocol: newProtocol
                        });
                      }}
                      className="w-4 h-4 accent-aperture-orange bg-black border-aperture-gray"
                    />
                    <label htmlFor="useWebSocket" className="text-[10px] uppercase text-aperture-orange font-bold tracking-wider cursor-pointer">
                      Use WebSocket Protocol (Experimental)
                    </label>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center">
                <p className="text-xs text-aperture-gray uppercase tracking-[0.3em]">Connection: Remote_Aperture_Server</p>
                <p className="text-[10px] text-aperture-gray/40 mt-2 uppercase">Status: Ready to link</p>
              </div>
            )}
          </div>

          <div className="pt-4 flex justify-between items-center border-t border-aperture-gray/30">
            <span className="text-[10px] text-aperture-gray uppercase animate-pulse">Waiting for input...</span>
            <button
              onClick={onClose}
              className="px-8 py-2 bg-aperture-orange text-black uppercase text-xs font-bold tracking-[0.2em] hover:bg-white transition-all cursor-pointer shadow-[0_0_20px_rgba(247,148,30,0.3)]"
            >
              [ Commit_Changes ]
            </button>
          </div>
        </div>
        
        <AsciiBar char="=" corner="+" />
      </div>
    </div>
  );
};
