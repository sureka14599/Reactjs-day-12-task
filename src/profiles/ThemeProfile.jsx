import { useContext } from "react";
import ThemeContext from "../contexts/ThemeContext";

const ThemeProfile = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <section>
      <h2>12. Theme Toggle using Context</h2>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </section>
  );
};

export default ThemeProfile;
