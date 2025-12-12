import { useContext } from "react";
import CounterContext from "../contexts/CounterContext";

const DefaultValueProfile = () => {
  const value = useContext(CounterContext);

  return (
    <section>
      <h2>6. Default Context Value</h2>
      <p>
        Default CounterContext value (without provider):{" "}
        {JSON.stringify(value)}
      </p>
    </section>
  );
};

export default DefaultValueProfile;
