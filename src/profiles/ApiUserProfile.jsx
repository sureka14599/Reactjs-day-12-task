import { useContext } from "react";
import ApiUserContext from "../contexts/ApiUserContext";

const ApiUserProfile = () => {
  const user = useContext(ApiUserContext);

  if (!user) {
    return (
      <section>
        <h2>13. Context with API Data</h2>
        <p>Loading user...</p>
      </section>
    );
  }

  return (
    <section>
      <h2>13. Context with API Data</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </section>
  );
};

export default ApiUserProfile;
