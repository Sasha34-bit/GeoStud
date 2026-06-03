import { useEffect } from "react";

const DisableBodyScroll = ({ active }: { active: boolean }) => {
  useEffect(() => {
    if (!active) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [active]);

  return null;
};

export default DisableBodyScroll;
