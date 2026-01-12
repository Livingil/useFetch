import { useToggle } from "./useToggle";

export const App = () => {
  const [value, toggle] = useToggle(["blue", "orange", "cyan", "teal"]);
  // const [value, toggle] = useToggle(["light", "dark"]);
  // const [value, toggle] = useToggle();

  return <button onClick={() => toggle()}>{`${value}`}</button>;
};
