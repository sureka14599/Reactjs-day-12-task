import { useContext } from "react";
import CounterContext from "../contexts/CounterContext";

const CounterProfile = () => {
  const { count, increment, decrement } = useContext(CounterContext);

  return (
    <section>
      <h2>7–9. Dynamic Counter with Context</h2>
      <p>Current count: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <p>Nested child would also see the same count value.</p>
    </section>
  );
};

export default CounterProfile;
