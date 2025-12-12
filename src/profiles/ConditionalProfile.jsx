import { useContext } from "react";
import UserContext from "../contexts/UserContext";

const ConditionalProfile = () => {
  const { user } = useContext(UserContext);

  return (
    <section>
      <h2>11. Conditional Rendering with Context</h2>
      {user.isAdmin ? (
        <p>Welcome Admin, you can manage the app.</p>
      ) : (
        <p>Welcome User, you have limited access.</p>
      )}
    </section>
  );
};

export default ConditionalProfile;
