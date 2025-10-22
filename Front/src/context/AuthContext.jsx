import { createContext, useState, useContext, useEffect } from "react";
import { supabase } from "../../supabaseClient.js";

const AuthContext = createContext();
function AuthContextProvider({ children }) {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    async function getInitialSession() {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          throw error;
        }
        console.log(data.session);
        setSession(data.session);
      } catch (error) {
        console.error("Unexpected error trying to get session", error.message);
      }
    }
    getInitialSession();

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      console.log("Session changed : ", session);
    });
  }, []);

  return (
    <AuthContext.Provider value={{ session }}>{children}</AuthContext.Provider>
  );
}

export default AuthContextProvider;

export const useAuth = () => {
  return useContext(AuthContext);
};
