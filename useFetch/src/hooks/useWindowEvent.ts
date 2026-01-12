import { useEffect } from "react";

interface UseWindowEvent {
  (
    type: keyof WindowEventMap,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | AddEventListenerOptions
  ): void;
}

export const useWindowEvent: UseWindowEvent = (type, listener, options) => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    window.addEventListener(type, listener, options);
    return () => {
      window.removeEventListener(type, listener, options);
    };
  }, [type, listener, options]);
};
