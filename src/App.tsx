import { HeroUIProvider } from '@heroui/react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Feed from './pages/Feed'
import Profile from './pages/Profile'
import AuthenticationLayout from './layouts/AuthenticationLayout'
import Signup from './pages/Signup'
import Signin from './pages/Signin'
import NotFound from './pages/NotFound'
import { ToastProvider } from "@heroui/toast"
import ProtectedRoutes from './protectedRoutes/ProtectedRoutes'
import GuestRoutes from './protectedRoutes/GuestRoutes'


const router = createBrowserRouter([
  {
    path: '', element: <MainLayout />, children: [
      { index: true, element: <ProtectedRoutes><Feed /></ProtectedRoutes> },
      { path: 'profile', element: <ProtectedRoutes><Profile /></ProtectedRoutes> },
      { path: '*', element: <NotFound /> }
    ]
  },
  {
    path: 'auth', element: <AuthenticationLayout />, children: [
      { path: 'signin', element: <GuestRoutes><Signin /></GuestRoutes> },
      { path: 'signup', element: <GuestRoutes><Signup /></GuestRoutes> }
    ]
  },
])

function App() {
  return (
    <HeroUIProvider>
      <ToastProvider
        placement="top-center"
        toastOffset={20}
        toastProps={{
          timeout: 1000,
          variant: "flat",
          classNames: {
            base: `
        rounded-2xl
        border
        border-divider
        bg-background/90
        backdrop-blur-xl
        shadow-xl
        p-4
      `,
            title: "text-sm font-bold text-foreground",
            description: "text-xs text-foreground/70",
            icon: "w-6 h-6",
            closeButton: "text-foreground/50 hover:text-foreground",
          },
        }}
      />
      <RouterProvider router={router}></RouterProvider>
    </HeroUIProvider>
  )
}

export default App
