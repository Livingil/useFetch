import { useCallback, useEffect, useState } from "react";

type LocalStorageSetValue = string;
type LocalStorageReturnValue = LocalStorageSetValue | null;

type UseLocalStorage = (key: string) => [
  value: LocalStorageReturnValue,
  {
    setItem: (value: LocalStorageSetValue) => void;
    removeItem: () => void;
  }
];

const readValue = (key: string) => {
  if (typeof window === "undefined") {
    return null;
  } else {
    return window.localStorage.getItem(key);
  }
};

export const useLocalStorage: UseLocalStorage = (key) => {
  const [value, setValue] = useState(() => readValue(key));

  useEffect(() => {
    setValue(readValue(key));
  }, [key]);

  const setItem = useCallback(
    (newValue: LocalStorageSetValue): void => {
      if (typeof window === "undefined") {
        return;
      } else {
        window.localStorage.setItem(key, newValue);
        setValue(newValue);
      }
    },
    [key]
  );

  const removeItem = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    } else {
      window.localStorage.removeItem(key);
      setValue(null);
    }
  }, [key]);

  return [value, { setItem, removeItem }];
};
