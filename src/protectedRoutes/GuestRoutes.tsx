import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

type GuestRoutesProps = {
  children: ReactNode;
};

export default function GuestRoutes({ children }: GuestRoutesProps) {
  const auth = useContext(AuthContext);

  return auth?.token
    ? <Navigate to="/" replace />
    : children;
}