import InfoContext from "../contexts/InfoContext";

const InfoProvider = ({ children }) => {
  const value = "Hello from InfoProvider (Context value)";

  return (
    <InfoContext.Provider value={value}>
      {children}
    </InfoContext.Provider>
  );
};

export default InfoProvider;
