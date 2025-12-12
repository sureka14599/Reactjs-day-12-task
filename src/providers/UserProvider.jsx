import { useState } from "react";
import UserContext from "../contexts/UserContext";
import ThemeContext from "../contexts/ThemeContext";

const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "John Doe",
    isAdmin: true,
  });

  const themeValue = {
    theme: "light",
  };

  return (
    <ThemeContext.Provider value={themeValue}>
      <UserContext.Provider value={{ user, setUser }}>
        {children}
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
};

export default UserProvider;
