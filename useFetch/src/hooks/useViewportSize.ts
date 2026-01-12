import { useCallback, useState } from "react";
import { useWindowEvent } from "./useWindowEvent";

interface Size {
  height: number;
  width: number;
}

const initialSize = {
  height: 0,
  width: 0,
};

const initSizeFunc = () => {
  if (typeof window === "undefined") return initialSize;
  return { height: window.innerHeight, width: window.innerWidth };
};

export const useViewportSize = () => {
  const [size, setSize] = useState<Size>(() => initSizeFunc());
  const { height, width } = size;

  const updateSize = useCallback(() => setSize(initSizeFunc()), []);
  useWindowEvent("resize", updateSize);

  return { height, width };
};
