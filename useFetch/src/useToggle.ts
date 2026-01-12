import { useCallback, useMemo, useReducer } from "react";

export type ToggleAction<T> = { type: "NEXT" } | { type: "SET"; value: T };

export type ToggleFn<T> = (...args: [] | [T]) => void;

export type UseToggle = {
  (): [boolean, ToggleFn<boolean>];
  <T>(values: readonly T[]): [T, ToggleFn<T>];
};

export const useToggle: UseToggle = <T>(values?: readonly T[]) => {
  const items = useMemo<readonly T[]>(
    () => values ?? ([true, false] as unknown as readonly T[]),
    [values]
  );

  const reducer = useCallback(
    (index: number, action: ToggleAction<T>): number => {
      if (items.length === 0) return index;

      if (action.type === "NEXT") return (index + 1) % items.length;

      const nextIndex = items.indexOf(action.value);
      return nextIndex === -1 ? index : nextIndex;
    },
    [items]
  );

  const [index, dispatch] = useReducer(reducer, 0);

  const toggle = useCallback<ToggleFn<T>>((...args) => {
    if (args.length === 0) dispatch({ type: "NEXT" });
    else dispatch({ type: "SET", value: args[0] });
  }, []);

  const result: [T, ToggleFn<T>] = [items[index], toggle];
  return result;
};
