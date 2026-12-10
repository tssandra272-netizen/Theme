import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const AppContext = createContext();

const themes = {
  light: {
    app: "#f5f6fc",
    card: "#ffffff",
    text: "#20213a",
    muted: "#777b91",
    accent: "#7657f6",
    border: "#e8e8f1",
    soft: "#eeeaff",
    sidebar: "#ffffff",
    sidebarText: "#20213a",
    sidebarMuted: "#777b91",
    heroStart: "#5540b8",
    heroMiddle: "#7657f6",
    heroEnd: "#a18aff",
    shadow: "rgba(118,87,246,.12)",
  },

  dark: {
    app: "#111322",
    card: "#1b1e32",
    text: "#f5f5ff",
    muted: "#a3a5ba",
    accent: "#a18aff",
    border: "#30334a",
    soft: "#302852",
    sidebar: "#17192b",
    sidebarText: "#f5f5ff",
    sidebarMuted: "#a3a5ba",
    heroStart: "#30245f",
    heroMiddle: "#5540a0",
    heroEnd: "#9279df",
    shadow: "rgba(161,138,255,.12)",
  },

  blue: {
    app: "#eef5ff",
    card: "#ffffff",
    text: "#17345e",
    muted: "#647b9b",
    accent: "#2878ed",
    border: "#d8e7ff",
    soft: "#e0edff",
    sidebar: "#17345e",
    sidebarText: "#ffffff",
    sidebarMuted: "#c2d7f5",
    heroStart: "#164b9b",
    heroMiddle: "#2878ed",
    heroEnd: "#68a5f5",
    shadow: "rgba(40,120,237,.12)",
  },

  green: {
    app: "#effaf4",
    card: "#ffffff",
    text: "#174b35",
    muted: "#668775",
    accent: "#16a36a",
    border: "#d5efdf",
    soft: "#dcf8e8",
    sidebar: "#174b35",
    sidebarText: "#ffffff",
    sidebarMuted: "#bce5ce",
    heroStart: "#145c3c",
    heroMiddle: "#16a36a",
    heroEnd: "#62c997",
    shadow: "rgba(22,163,106,.12)",
  },

  red: {
    app: "#fff1f2",
    card: "#ffffff",
    text: "#881337",
    muted: "#9f5368",
    accent: "#e11d48",
    border: "#fecdd3",
    soft: "#ffe4e6",
    sidebar: "#881337",
    sidebarText: "#ffffff",
    sidebarMuted: "#ffd1dc",
    heroStart: "#881337",
    heroMiddle: "#e11d48",
    heroEnd: "#fb7185",
    shadow: "rgba(225,29,72,.12)",
  },

  brown: {
    app: "#f8f1e9",
    card: "#ffffff",
    text: "#573b2a",
    muted: "#92745f",
    accent: "#8b5e3c",
    border: "#e8d5c2",
    soft: "#efe0d0",
    sidebar: "#573b2a",
    sidebarText: "#ffffff",
    sidebarMuted: "#e4cbb7",
    heroStart: "#573b2a",
    heroMiddle: "#8b5e3c",
    heroEnd: "#c08b61",
    shadow: "rgba(139,94,60,.12)",
  },

  yellow: {
    app: "#fffbeb",
    card: "#ffffff",
    text: "#713f12",
    muted: "#a17b37",
    accent: "#d99b08",
    border: "#fde68a",
    soft: "#fef3c7",
    sidebar: "#713f12",
    sidebarText: "#ffffff",
    sidebarMuted: "#f9dfa0",
    heroStart: "#94630a",
    heroMiddle: "#d99b08",
    heroEnd: "#f5c84b",
    shadow: "rgba(217,155,8,.12)",
  },

  orange: {
    app: "#fff7ed",
    card: "#ffffff",
    text: "#7c2d12",
    muted: "#a66b4b",
    accent: "#f97316",
    border: "#fed7aa",
    soft: "#ffedd5",
    sidebar: "#7c2d12",
    sidebarText: "#ffffff",
    sidebarMuted: "#ffd3b3",
    heroStart: "#9a3412",
    heroMiddle: "#f97316",
    heroEnd: "#fbad61",
    shadow: "rgba(249,115,22,.12)",
  },

  pink: {
    app: "#fdf2f8",
    card: "#ffffff",
    text: "#831843",
    muted: "#a65b82",
    accent: "#ec4899",
    border: "#fbcfe8",
    soft: "#fce7f3",
    sidebar: "#831843",
    sidebarText: "#ffffff",
    sidebarMuted: "#f8c7df",
    heroStart: "#9d174d",
    heroMiddle: "#ec4899",
    heroEnd: "#f59ac6",
    shadow: "rgba(236,72,153,.12)",
  },

  teal: {
    app: "#f0fdfa",
    card: "#ffffff",
    text: "#134e4a",
    muted: "#52827e",
    accent: "#0d9488",
    border: "#99f6e4",
    soft: "#ccfbf1",
    sidebar: "#134e4a",
    sidebarText: "#ffffff",
    sidebarMuted: "#b8eee6",
    heroStart: "#115e59",
    heroMiddle: "#0d9488",
    heroEnd: "#5eead4",
    shadow: "rgba(13,148,136,.12)",
  },

  rosewood: {
    app: "#1e1219",
    card: "#2b1b24",
    text: "#f8eaf0",
    muted: "#c0a5b2",
    accent: "#e58aa5",
    border: "#49303d",
    soft: "#432b38",
    sidebar: "#24151e",
    sidebarText: "#f8eaf0",
    sidebarMuted: "#c9a7b7",
    heroStart: "#542638",
    heroMiddle: "#9b4968",
    heroEnd: "#d47a98",
    shadow: "rgba(229,138,165,.12)",
  },
};

const defaultUser = {
  name: "Sandra",
  email: "sandra@gmail.com",
  about: "Welcome to my personal workspace.",
};

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return themes[saved] ? saved : "light";
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    return savedUser
      ? JSON.parse(savedUser)
      : defaultUser;
  });

  useEffect(() => {
    const root = document.documentElement;
    const selected = themes[theme];

    const variables = {
      "--app-bg": selected.app,
      "--card-bg": selected.card,
      "--text-color": selected.text,
      "--muted-color": selected.muted,
      "--accent-color": selected.accent,
      "--border-color": selected.border,
      "--soft-accent": selected.soft,
      "--sidebar-bg": selected.sidebar,
      "--sidebar-text": selected.sidebarText,
      "--sidebar-muted": selected.sidebarMuted,
      "--hero-start": selected.heroStart,
      "--hero-middle": selected.heroMiddle,
      "--hero-end": selected.heroEnd,
      "--shadow-color": selected.shadow,
    };

    Object.entries(variables).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  const changeTheme = (newTheme) => {
    if (themes[newTheme]) {
      setTheme(newTheme);
    }
  };

  const toggleTheme = () => {
    setTheme((previous) =>
      previous === "dark" ? "light" : "dark"
    );
  };

  const updateUser = (newName) => {
    setUser((previous) => ({
      ...previous,
      name: newName,
    }));
  };

  const resetPreferences = () => {
    setTheme("light");
    setUser({ ...defaultUser });
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        user,
        changeTheme,
        toggleTheme,
        updateUser,
        resetPreferences,
        validThemes: Object.keys(themes),
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);