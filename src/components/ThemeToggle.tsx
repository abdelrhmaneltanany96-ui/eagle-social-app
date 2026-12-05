import { useEffect, useState } from "react";
import { Switch } from "@heroui/react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(
    () => localStorage.getItem("theme") === "dark" ? "dark" : "light"
  );

  // Apply and save the current theme
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );

    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <Switch
      isSelected={theme === "dark"}
      onValueChange={(isSelected) =>
        setTheme(isSelected ? "dark" : "light")
      }
      size="lg"
      color="secondary"
      aria-label="Toggle dark mode"
      thumbIcon={({ isSelected }) =>
        isSelected ? (
          <span className="text-sm">🌙</span>
        ) : (
          <span className="text-sm">☀️</span>
        )
      }
      classNames={{
        wrapper: "bg-zinc-200 group-data-[selected=true]:bg-eagle-purple",
        thumb: "bg-white shadow-md",
      }}
    />
  );
}