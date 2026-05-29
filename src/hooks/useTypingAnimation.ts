import { useCallback } from "react";
import { Message } from "@/types/chat";

export const useTypingAnimation = (
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>,
  setChatMessages: React.Dispatch<React.SetStateAction<Message[]>>
) => {
  const animateMessage = useCallback((messageId: string, fullText: string, duration: number, isChat: boolean) => {
    const words = fullText.split(" ");
    if (words.length === 0 || duration <= 0 || isNaN(duration) || duration === Infinity || fullText === "[AUDIO TRANSMISSION RECEIVED]") {
      const setter = isChat ? setChatMessages : setMessages;
      setter(prev => prev.map(m => m.id === messageId ? { ...m, text: fullText } : m));
      return;
    }

    const wordDelay = (duration * 1000) / words.length;
    let currentWordIndex = 0;

    const interval = setInterval(() => {
      currentWordIndex++;
      const currentText = words.slice(0, currentWordIndex).join(" ");
      const setter = isChat ? setChatMessages : setMessages;
      setter(prev => prev.map(m => m.id === messageId ? { ...m, text: currentText } : m));

      if (currentWordIndex >= words.length) {
        clearInterval(interval);
      }
    }, wordDelay);
  }, [setMessages, setChatMessages]);

  return { animateMessage };
};
