import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

import { UserService } from "../services/user.service";
import type { User } from "../types/user.types";



interface AuthContextType {
  token: string | null;
  setToken: (token: string | null) => void;
  user: User | null;
  isUserLoading: boolean;
}


export const AuthContext = createContext<AuthContextType | null>(null);



export default function AuthProvider({ children }: { children: ReactNode }) {

  const [user, setUser] = useState<User | null>(null);
  const [isUserLoading, setIsUserLoading] = useState(false);

  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem("token")
  );

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);


  useEffect(() => {
    let ignore = false;

    if (!token) {
      setUser(null);
      setIsUserLoading(false);
      return;
    }

    setUser(null);
    setIsUserLoading(true);

    UserService.getProfile(token)
      .then((res) => {
        if (!ignore) {
          setUser(res.data.data.user);
        }
      })
      .catch((err) => {
        if (!ignore) {
          console.error(err.message);
        }
      })
      .finally(() => {
        if (!ignore) {
          setIsUserLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        token,
        setToken,
        user,
        isUserLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}