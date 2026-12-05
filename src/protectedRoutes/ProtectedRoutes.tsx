import { type ReactNode } from 'react'
import { Navigate } from 'react-router-dom';

type ProtectedRoutesProps = {
    children : ReactNode
};

export default function ProtectedRoutes( {children} : ProtectedRoutesProps  ) {
  return localStorage.getItem("token")? children : <Navigate to={"/auth/signin"} />;
}
