import { useContext } from "react";
import CounterContext from "../contexts/CounterContext";

const SiblingProfile = () => {
  const { count } = useContext(CounterContext);

  return (
    <section>
      <h2>5. Multiple Components with Context</h2>
      <p>Sibling A sees count: {count}</p>
      <p>Sibling B also sees count: {count}</p>
    </section>
  );
};

export default SiblingProfile;
