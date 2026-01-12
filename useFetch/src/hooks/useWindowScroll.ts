import { useCallback, useState } from "react";
import { useWindowEvent } from "./useWindowEvent";

type ScrollPosition = { x: number; y: number };

type ScrollToPosition = Partial<ScrollPosition>;

const initialScroll = {
  x: 0,
  y: 0,
};

const initScrollFunc = () => {
  if (typeof window === "undefined") return initialScroll;
  return { x: window.scrollX, y: window.scrollY };
};

export const useWindowScroll = (): [
  ScrollPosition,
  (pos: ScrollToPosition) => void
] => {
  const [scroll, setScroll] = useState(() => initScrollFunc());

  const handleScroll = useCallback(() => {
    setScroll(initScrollFunc());
  }, []);

  useWindowEvent("scroll", handleScroll, { passive: true });

  const scrollTo = useCallback(
    ({ x = scroll.x, y = scroll.y }: ScrollToPosition) => {
      if (typeof window === "undefined") return;
      window.scrollTo(x, y);
    },
    [scroll.x, scroll.y]
  );

  return [scroll, scrollTo];
};
