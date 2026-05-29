import { useRef, useEffect, useCallback } from "react";

export const useAudioPlayer = (volume: number) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      // Ensure volume is a valid number between 0 and 1
      const safeVolume = isNaN(volume) ? 0.5 : Math.max(0, Math.min(1, volume));
      audioRef.current.volume = safeVolume;
    }
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio && audio.src.startsWith('blob:')) {
        URL.revokeObjectURL(audio.src);
      }
    };
  }, []);

  const playAudio = useCallback((audioUrl: string, onLoadedMetadata?: (duration: number) => void, onEnded?: () => void) => {
    if (audioRef.current) {
      const audio = audioRef.current;
      audio.pause();
      
      if (audio.src && audio.src.startsWith('blob:')) {
        URL.revokeObjectURL(audio.src);
      }

      audio.src = audioUrl;
      const safeVolume = isNaN(volume) ? 0.5 : Math.max(0, Math.min(1, volume));
      audio.volume = safeVolume;
      audio.load();

      const handleLoadedMetadata = () => {
        if (onLoadedMetadata) onLoadedMetadata(audio.duration);
      };

      const handleEnded = () => {
        if (onEnded) onEnded();
      };

      audio.addEventListener('loadedmetadata', handleLoadedMetadata, { once: true });
      audio.addEventListener('ended', handleEnded, { once: true });

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          if (error.name !== 'AbortError') {
            console.error("Audio playback error:", error);
          }
        });
      }
    }
  }, [volume]);

  return { audioRef, playAudio };
};
