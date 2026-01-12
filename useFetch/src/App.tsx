import { useViewportSize } from "./hooks/useViewportSize";

export const App = () => {
  const { height, width } = useViewportSize();

  return (
    <>
      Width: {width}, height: {height}
    </>
  );
};
