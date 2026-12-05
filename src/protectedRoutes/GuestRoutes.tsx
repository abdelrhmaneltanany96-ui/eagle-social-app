import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";

type GuestRoutesProps = {
  children: ReactNode;
};

export default function GuestRoutes({ children }: GuestRoutesProps) {
  return localStorage.getItem("token")
    ? <Navigate to="/" replace />
    : children;
}