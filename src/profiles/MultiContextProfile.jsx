import { useContext } from "react";
import UserContext from "../contexts/UserContext";
import ThemeContext from "../contexts/ThemeContext";

const MultiContextProfile = () => {
  const { user } = useContext(UserContext);
  const themeValue = useContext(ThemeContext);

  const theme =
    typeof themeValue === "string"
      ? themeValue
      : themeValue.theme || "light";

  return (
    <section>
      <h2>10. Multiple Contexts</h2>
      <p>
        User: {user.name}, Theme: {theme}
      </p>
    </section>
  );
};

export default MultiContextProfile;
