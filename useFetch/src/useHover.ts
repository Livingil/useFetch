import { useEffect, useRef, useState } from "react";

type Hover = {
  hovered: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
};

export const useHover = (): Hover => {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const onEnter = () => setHovered(true);
    const onLeave = () => setHovered(false);

    element.addEventListener("mouseenter", onEnter);
    element.addEventListener("mouseleave", onLeave);
    return () => {
      element.removeEventListener("mouseenter", onEnter);
      element.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return { hovered, ref };
};
