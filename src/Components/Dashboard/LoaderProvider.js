import { createContext, useContext, useState, useEffect } from "react";
import { loader } from "../../utils/loaderControl"; // adjust path
const LoaderContext = createContext();
export const useLoader = () => useContext(LoaderContext);

export const LoaderProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loader.register(setLoading);
  }, []);

  return (
    <LoaderContext.Provider value={{ loading }}>
      {children}
    </LoaderContext.Provider>
  );
};
