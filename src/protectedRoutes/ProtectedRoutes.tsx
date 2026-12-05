import { type ReactNode } from 'react'
import { Navigate } from 'react-router-dom';

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

type ProtectedRoutesProps = {
    children : ReactNode
};

export default function ProtectedRoutes( {children} : ProtectedRoutesProps  ) {
  const auth = useContext(AuthContext);

  return auth?.token ? children : <Navigate to={"/auth/signin"} replace />;
}
