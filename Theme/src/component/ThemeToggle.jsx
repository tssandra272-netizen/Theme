import { Sun, Moon } from "lucide-react";

import { useAppContext } from "../context/AppContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useAppContext();

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-3 theme-card p-3 rounded-xl border transition-all"
    >

      {theme === "dark" ? (
        <Moon className="text-violet-500" />
      ) : (
        <Sun className="text-orange-500" />
      )}

      <span className="text-sm font-medium">
        {theme === "dark" ? "Dark Mode" : "Light Mode"}
      </span>

    </button>
  );
};

export default ThemeToggle;