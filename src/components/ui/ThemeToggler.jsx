import { useEffect, useState } from "react";
import { SunIcon, MoonIcon } from "@radix-ui/react-icons";

export default function ThemeToggler() {
  const [globalTheme, setGlobalTheme] = useState(
    () => localStorage.getItem("globalTheme") || "light",
  );

  const toggleDarkTheme = () => {
    const newTheme = globalTheme === "dark" ? "light" : "dark";
    localStorage.setItem("globalTheme", newTheme);
    setGlobalTheme(newTheme);
  };

  useEffect(() => {
    document.body.classList.toggle("dark", globalTheme === "dark");
  }, [globalTheme]);

  return (
    <button
      type="button"
      onClick={toggleDarkTheme}
      className="mb text-gray-350"
      aria-label={`Switch to ${globalTheme === "dark" ? "light" : "dark"} theme`}
      aria-pressed={globalTheme === "dark"}
    >
      {globalTheme === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
