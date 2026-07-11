import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("bulkmail_auth") === "true"
  );

  function login() {
    localStorage.setItem("bulkmail_auth", "true");
    setIsLoggedIn(true);
  }

  function logout() {
    localStorage.removeItem("bulkmail_auth");
    setIsLoggedIn(false);
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  return useContext(AuthContext);
}

export { AuthProvider, useAuth };
