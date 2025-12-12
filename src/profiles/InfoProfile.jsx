import { useContext } from "react";
import InfoContext from "../contexts/InfoContext";

const InfoProfile = () => {
  const info = useContext(InfoContext);

  return (
    <section>
      <h2>2–4. Simple Context + Provider + useContext</h2>
      <p>Context value received in child: {info}</p>
    </section>
  );
};

export default InfoProfile;
