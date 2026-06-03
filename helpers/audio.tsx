import { useEffect, useRef } from "react";

export const useNotificationSound = (src = "/litvin.mp3") => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(src);
  }, [src]);

  const play = () => {
    audioRef.current?.play().catch(() => void 0);
  };

  return { play };
};
