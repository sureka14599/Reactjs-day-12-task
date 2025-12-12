import { useEffect, useState } from "react";
import ApiUserContext from "../contexts/ApiUserContext";

const ApiUserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => res.json())
      .then((data) => {
        setUser({ name: data.name, email: data.email });
      })
      .catch(() => {
        setUser({ name: "Fallback User", email: "unknown@example.com" });
      });
  }, []);

  return (
    <ApiUserContext.Provider value={user}>
      {children}
    </ApiUserContext.Provider>
  );
};

export default ApiUserProvider;
