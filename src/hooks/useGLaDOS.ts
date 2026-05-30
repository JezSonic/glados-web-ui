import { useState, useRef, useEffect, useCallback } from "react";
import { Message, BackendType, SelfHostedConfig } from "@/types/chat";
import { INITIAL_VOICE_MESSAGES, INITIAL_CHAT_MESSAGES } from "@/constants/glados";
import { getApiEndpoint, decodeLlmAnswer, isWebSocketEndpoint } from "@/utils/api";
import { useAudioPlayer } from "./useAudioPlayer";
import { useTypingAnimation } from "./useTypingAnimation";

export const useGLaDOS = () => {
  const [messages, setMessages] = useState<Message[]>(INITIAL_VOICE_MESSAGES);
  const [chatMessages, setChatMessages] = useState<Message[]>(INITIAL_CHAT_MESSAGES);
  const [activeTab, setActiveTab] = useState<'voice' | 'chat'>('voice');
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [backendType, setBackendType] = useState<BackendType>('hosted');
  const [selfHostedConfig, setSelfHostedConfig] = useState<SelfHostedConfig>({
    protocol: 'http',
    host: 'localhost',
    port: '8000'
  });
  const [isLoaded, setIsLoaded] = useState(false);

  // Load settings from localStorage
  useEffect(() => {
    try {
      const savedVolume = localStorage.getItem('glados_volume');
      const savedBackend = localStorage.getItem('glados_backendType');
      const savedConfig = localStorage.getItem('glados_selfHostedConfig');

      // Use setTimeout to avoid synchronous setState in effect (Next.js rule)
      const timeout = setTimeout(() => {
        if (savedVolume !== null) {
          const val = parseFloat(savedVolume);
          if (!isNaN(val)) setVolume(Math.max(0, Math.min(1, val)));
        }
        if (savedBackend) setBackendType(savedBackend as BackendType);
        if (savedConfig) {
          try {
            setSelfHostedConfig(JSON.parse(savedConfig));
          } catch (e) {
            console.error("Failed to parse saved config", e);
          }
        }
        setIsLoaded(true);
      }, 0);

      return () => clearTimeout(timeout);
    } catch (e) {
      console.error("Failed to load settings from localStorage", e);
      setTimeout(() => setIsLoaded(true), 0);
    }
  }, []);

  // Save settings to localStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('glados_volume', volume.toString());
      localStorage.setItem('glados_backendType', backendType);
      localStorage.setItem('glados_selfHostedConfig', JSON.stringify(selfHostedConfig));
    } catch (e) {
      console.error("Failed to save settings to localStorage", e);
    }
  }, [volume, backendType, selfHostedConfig, isLoaded]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const { audioRef, playAudio } = useAudioPlayer(volume);
  const { animateMessage } = useTypingAnimation(setMessages, setChatMessages);

  // Auto-scroll effect
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, chatMessages, activeTab]);

  // Loading timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      const startTime = Date.now();
      interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isLoading]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    
    const userMsgObj: Message = { id: Date.now().toString(), role: "user", text: userMessage };
    if (activeTab === 'voice') {
      setMessages((prev) => [...prev, userMsgObj]);
    } else {
      setChatMessages((prev) => [...prev, userMsgObj]);
    }
    
    setIsLoading(true);

    try {
      const endpoint = getApiEndpoint(activeTab, backendType, selfHostedConfig);
      if (!endpoint) throw new Error("Endpoint not configured");

      const messageId = (Date.now() + 1).toString();
      const isChat = activeTab === 'chat';

      if (isWebSocketEndpoint(endpoint)) {
        await handleWebSocketCommunication(endpoint, userMessage, messageId, isChat);
      } else {
        await handleHttpCommunication(endpoint, userMessage, messageId, isChat);
      }
    } catch (error) {
      console.error(error);
      let errorText = "FATAL ERROR: System communication failure. Cake supply depleted.";
      const err = error as { name?: string; message?: string };
      if (err.name === 'TimeoutError' || err.name === 'AbortError' || err.message === 'GATEWAY_TIMEOUT') {
        errorText = "FATAL ERROR: Gateway timeout. Connection terminated after 300s of silence.";
      }
      
      const errorMessage: Message = { id: Date.now().toString(), role: "glados", text: errorText };
      if (activeTab === 'voice') {
        setMessages((prev) => [...prev, errorMessage]);
      } else {
        setChatMessages((prev) => [...prev, errorMessage]);
      }
    } finally {
      setIsLoading(false);
      setElapsedTime(0);
    }
  }, [input, isLoading, activeTab, backendType, selfHostedConfig, playAudio, animateMessage]);

  const handleHttpCommunication = async (endpoint: string, userMessage: string, messageId: string, isChat: boolean) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5 * 60 * 1000);

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ voice: "glados", input: userMessage }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      if (response.status === 504) throw new Error("GATEWAY_TIMEOUT");
      throw new Error("Failed to communicate with GLaDOS");
    }

    const llmAnswer = isChat ? decodeLlmAnswer(response.headers.get("X-LLM-Answer")) : "";
    const audioBlob = await response.blob();
    const audioUrl = URL.createObjectURL(audioBlob);

    processGLaDOSResponse(messageId, isChat, audioUrl, llmAnswer);
  };

  const handleWebSocketCommunication = (endpoint: string, userMessage: string, messageId: string, isChat: boolean) => {
    return new Promise<void>((resolve, reject) => {
      const socket = new WebSocket(endpoint);
      let llmAnswer = "";
      let audioBlob: Blob | null = null;

      socket.onopen = () => {
        const payload = isChat ? { input: userMessage } : { input: userMessage, response_format: "mp3" };
        socket.send(JSON.stringify(payload));
      };

      socket.onmessage = async (event) => {
        if (typeof event.data === "string") {
          try {
            const data = JSON.parse(event.data);
            if (data.answer) llmAnswer = data.answer;
          } catch (e) {
            console.warn("Failed to parse WS message", e);
          }
        } else if (event.data instanceof Blob) {
          audioBlob = event.data;
          // After receiving binary data, we assume the response is complete for these simple endpoints
          const audioUrl = URL.createObjectURL(audioBlob);
          processGLaDOSResponse(messageId, isChat, audioUrl, llmAnswer);
          socket.close();
          resolve();
        }
      };

      socket.onerror = (error) => {
        console.error("WebSocket error:", error);
        reject(new Error("WebSocket communication failure"));
      };

      socket.onclose = () => {
        if (!audioBlob) {
          reject(new Error("WebSocket closed without receiving audio data"));
        }
      };

      // Timeout for WS
      setTimeout(() => {
        if (socket.readyState !== WebSocket.CLOSED) {
          socket.close();
          reject(new Error("WebSocket timeout"));
        }
      }, 60000);
    });
  };

  const processGLaDOSResponse = (messageId: string, isChat: boolean, audioUrl: string, llmAnswer: string) => {
    const finalAnswerText = isChat ? (llmAnswer || "[AUDIO TRANSMISSION RECEIVED]") : "[AUDIO TRANSMISSION RECEIVED]";
    const gladosMsgObj: Message = { id: messageId, role: "glados", text: "", audioUrl };
    
    if (isChat) {
      setChatMessages(prev => [...prev, gladosMsgObj]);
    } else {
      setMessages(prev => [...prev, gladosMsgObj]);
    }

    playAudio(audioUrl, (duration) => {
      animateMessage(messageId, finalAnswerText, duration, isChat);
    }, () => {
      const setter = isChat ? setChatMessages : setMessages;
      setter(prev => prev.map(m => m.id === messageId ? { ...m, isFinished: true } : m));
    });
  };

  return {
    messages: activeTab === 'voice' ? messages : chatMessages,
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
  };
};
