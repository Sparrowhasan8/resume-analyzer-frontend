import { createContext, useContext, useEffect, useState } from "react";
import { getToken, saveToken, removeToken } from "../utils/token";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [token, setToken] = useState(getToken());

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(!!getToken());

  useEffect(() => {
    setToken(getToken());

    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    setIsAuthenticated(!!getToken());

  }, []);

  const login = (authResponse) => {

    saveToken(authResponse.token);

    localStorage.setItem(
      "user",
      JSON.stringify({
        userId: authResponse.userId,
        name: authResponse.name,
        email: authResponse.email,
      })
    );

    setToken(authResponse.token);

    setUser({
      userId: authResponse.userId,
      name: authResponse.name,
      email: authResponse.email,
    });

    setIsAuthenticated(true);
  };

  const logout = () => {

    removeToken();

    localStorage.removeItem("user");

    setToken(null);

    setUser(null);

    setIsAuthenticated(false);

  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );

};

export const useAuth = () => useContext(AuthContext);