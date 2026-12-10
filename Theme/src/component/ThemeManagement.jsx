import { useAppContext } from "../context/AppContext";

import {
  Sun,
  Moon,
  Palette,
  Leaf,
  Heart,
  Coffee,
  Flower2,
  Flame,
  Waves,
  Sparkles,
  Check,
} from "lucide-react";

const themes = [
  {
    name: "Light",
    value: "light",
    description: "Clean and bright",
    icon: Sun,
    color: "bg-gray-400",
  },
  {
    name: "Dark",
    value: "dark",
    description: "Comfortable dark mode",
    icon: Moon,
    color: "bg-slate-800",
  },
  {
    name: "Blue",
    value: "blue",
    description: "Cool blue appearance",
    icon: Palette,
    color: "bg-blue-500",
  },
  {
    name: "Green",
    value: "green",
    description: "Fresh green appearance",
    icon: Leaf,
    color: "bg-green-500",
  },
  {
    name: "Red",
    value: "red",
    description: "Bold red appearance",
    icon: Flame,
    color: "bg-red-500",
  },
  {
    name: "Brown",
    value: "brown",
    description: "Warm earthy appearance",
    icon: Coffee,
    color: "bg-amber-800",
  },
  {
    name: "Yellow",
    value: "yellow",
    description: "Bright sunny appearance",
    icon: Sparkles,
    color: "bg-yellow-500",
  },
  {
    name: "Orange",
    value: "orange",
    description: "Energetic orange appearance",
    icon: Flame,
    color: "bg-orange-500",
  },
  {
    name: "Pink",
    value: "pink",
    description: "Soft pink appearance",
    icon: Heart,
    color: "bg-pink-500",
  },
  {
    name: "Teal",
    value: "teal",
    description: "Fresh teal appearance",
    icon: Waves,
    color: "bg-teal-500",
  },
  {
    name: "Rosewood",
    value: "rosewood",
    description: "Elegant burgundy and rose",
    icon: Flower2,
    color: "bg-[#A94F70]",
  },
];

const ThemeManagement = () => {
  const { theme, changeTheme } = useAppContext();

  return (
    <div className="surface p-5 md:p-7">

      <div className="mb-6 flex items-center gap-3">
        <div className="theme-soft rounded-xl p-3">
          <Palette size={24} />
        </div>

        <div>
          <h2 className="text-xl font-bold">
            Theme Management
          </h2>

          <p className="theme-muted mt-1 text-sm">
            Choose your favourite appearance.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {themes.map((item) => {
          const Icon = item.icon;
          const isSelected = theme === item.value;

          return (
            <button
              key={item.value}
              onClick={() => changeTheme(item.value)}
              className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition-all duration-200 hover:-translate-y-1 ${
                isSelected
                  ? "border-[var(--accent-color)] bg-[var(--soft-accent)]"
                  : "border-[var(--border-color)] hover:border-[var(--accent-color)]"
              }`}
            >

              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}
              >
                <Icon size={23} className="text-white" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-bold">
                  {item.name}
                </h3>

                <p className="theme-muted mt-1 text-xs">
                  {item.description}
                </p>
              </div>

              {isSelected && (
                <div className="theme-accent flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                  <Check size={15} />
                </div>
              )}

            </button>
          );
        })}

      </div>
    </div>
  );
};

export default ThemeManagement;