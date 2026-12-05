import {
  Navbar as HerouiNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Avatar,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/react";
import ThemeToggle from "./ThemeToggle";

import { Link, useLocation, useNavigate } from "react-router-dom";
import EagleLogo from "../assets/eagle-logo.svg";

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {



  const { pathname } = useLocation();



  const navigate = useNavigate();

  function handleLogout() {
    auth?.setToken(null);
  }

  const auth = useContext(AuthContext);

  const user = auth?.user;

  return (
    <HerouiNavbar
      position="sticky"
      maxWidth="xl"
      isBordered
      className="bg-background"
    >
      {/* Brand */}
      <NavbarBrand>
        <Link to="/" className="flex items-center gap-2">
          <img
            src={EagleLogo}
            alt="Eagle Logo"
            className="h-10 w-10"
          />

          <span className="text-2xl font-bold tracking-tight">
            Eagle.
          </span>
        </Link>
      </NavbarBrand>

      {/* Navigation Links */}
      <NavbarContent justify="center" className="gap-5">

        <NavbarItem isActive={pathname === "/"}>
          <Link
            to="/"
            className={`transition-colors duration-300 ${pathname === "/"
              ? "font-bold text-eagle-purple"
              : "font-medium text-foreground hover:text-eagle-purple"
              }`}
          >
            Feed
          </Link>
        </NavbarItem>

        <NavbarItem isActive={pathname === "/profile"}>
          <Link
            to="/profile"
            className={`transition-colors duration-300 ${pathname === "/profile"
              ? "font-bold text-eagle-purple"
              : "font-medium text-foreground hover:text-eagle-purple"
              }`}
          >
            Profile
          </Link>
        </NavbarItem>

      </NavbarContent>

      {/* User Avatar */}
      <NavbarContent justify="end">
        <NavbarItem>
          <ThemeToggle />
        </NavbarItem>
        <NavbarItem>
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Avatar
                as="button"
                src={user?.photo}
                name={user?.name}
                size="sm"
                className="transition-transform"
              />
            </DropdownTrigger>

            <DropdownMenu aria-label="Profile Actions" variant="flat">


              <DropdownItem
                key="user-info"
                className="h-20 gap-2"
                isReadOnly
                showDivider
              >
                <p className="text-xs text-default-500">
                  Signed in as
                </p>

                <p className="font-semibold">
                  {user?.name}
                </p>

                <p className="text-xs text-default-500">
                  {user?.email}
                </p>
              </DropdownItem>


              <DropdownItem
                key="profile"
                showDivider
                onPress={() => navigate("/profile")}
              >
                My Profile
              </DropdownItem>


              <DropdownItem
                key="logout"
                color="danger"
                className="text-danger"
                onPress={handleLogout}
              >
                Log Out
              </DropdownItem>

            </DropdownMenu>



          </Dropdown>
        </NavbarItem>
      </NavbarContent>

    </HerouiNavbar>
  );
}