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

export default function Navbar() {
  const { pathname } = useLocation();

  // Temporary user data
  const username = "Ahmed";

  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/auth/signin");
  }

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
                name={username.charAt(0).toUpperCase()}
                color="primary"
                size="sm"
                className="cursor-pointer transition-transform"
              />
            </DropdownTrigger>

            <DropdownMenu aria-label="User Actions" variant="flat">

              <DropdownItem
                key="profile"
                onPress={() => navigate("/profile")}
              >
                My Profile
              </DropdownItem>

              <DropdownItem
                key="logout"
                color="danger"
                className="text-danger"
                showDivider={false}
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