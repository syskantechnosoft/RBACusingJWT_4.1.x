import {createContext, useContext, useState} from "react";

import api from "../api/axiosClient";

const AuthContext = createContext(null);

export function AuthProvider({children})
{
    const [user, setUser] = useState(() => {
        const token = sessionStorage.getItem("token");
        const role = sessionStorage.getItem("role");
        const name = sessionStorage.getItem("name");

        return token && role ? {name, role} : null;
    });

    const login = async (email, password) => {
        const response = await api.post("/auth/login",
                                        {email, password});

        const {token, role, name} = response.data;

        sessionStorage.setItem("token", token);
        sessionStorage.setItem("role", role);
        sessionStorage.setItem("name", name);

        setUser({name, role});

        return role;
    };

    const logout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("role");
        sessionStorage.removeItem("name");

        setUser(null);
    };

  return (
    <AuthContext.Provider value={{
        user, login, logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}