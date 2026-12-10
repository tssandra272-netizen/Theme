import {
  LayoutDashboard,
  User,
  Settings,
  Palette,
  Sparkles,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const navigation = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: User,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r p-5 md:flex"
        style={{
          backgroundColor: "var(--sidebar-bg)",
          color: "var(--sidebar-text)",
          borderColor: "var(--border-color)",
        }}
      >

        {/* Logo */}
        <div className="mb-10 flex items-center gap-3 px-2 pt-3">

          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
            style={{ backgroundColor: "var(--accent-color)" }}
          >
            <Sparkles size={23} />
          </div>

          <div>
            <h1 className="text-lg font-bold">
              NovaSpace
            </h1>

            <p
              className="text-xs"
              style={{ color: "var(--sidebar-muted)" }}
            >
              Personal Dashboard
            </p>
          </div>

        </div>

        {/* Navigation Heading */}
        <div
          className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest"
          style={{ color: "var(--sidebar-muted)" }}
        >
          Menu
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "shadow-sm"
                      : "hover:opacity-80"
                  }`
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive
                    ? "var(--soft-accent)"
                    : "transparent",
                  color: isActive
                    ? "var(--accent-color)"
                    : "var(--sidebar-text)",
                })}
              >
                <Icon size={20} />

                <span>{item.name}</span>
              </NavLink>
            );
          })}

        </nav>

        {/* Bottom Theme Card */}
        <div
          className="mt-8 rounded-2xl border p-4"
          style={{
            backgroundColor: "var(--card-bg)",
            borderColor: "var(--border-color)",
          }}
        >

          <div className="mb-3 flex items-center gap-2">

            <Palette
              size={18}
              style={{ color: "var(--accent-color)" }}
            />

            <span className="text-sm font-semibold">
              Customize Theme
            </span>

          </div>

          <p
            className="mb-4 text-xs leading-5"
            style={{ color: "var(--muted-color)" }}
          >
            Change the appearance of your workspace.
          </p>

          <NavLink
            to="/settings"
            className="block rounded-xl px-3 py-2 text-center text-sm font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: "var(--accent-color)" }}
          >
            Explore Themes
          </NavLink>

        </div>

        {/* Copyright */}
        <div
          className="mt-6 border-t pt-5 text-center text-xs"
          style={{
            borderColor: "var(--border-color)",
            color: "var(--sidebar-muted)",
          }}
        >
          © 2026 NovaSpace
        </div>

      </aside>

      {/* Mobile Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t px-2 py-3 md:hidden"
        style={{
          backgroundColor: "var(--sidebar-bg)",
          borderColor: "var(--border-color)",
        }}
      >

        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className="flex min-w-16 flex-col items-center gap-1 rounded-xl px-3 py-2 text-xs transition"
              style={({ isActive }) => ({
                color: isActive
                  ? "var(--accent-color)"
                  : "var(--sidebar-muted)",
                fontWeight: isActive ? "700" : "400",
              })}
            >
              <Icon size={21} />

              <span>{item.name}</span>
            </NavLink>
          );
        })}

      </nav>
    </>
  );
};

export default Sidebar;