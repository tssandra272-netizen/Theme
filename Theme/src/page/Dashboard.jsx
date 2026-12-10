import {
  ArrowUpRight,
  Clock,
  Settings,
  User,
  Palette,
  Sparkles,
  CheckCircle,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import ThemeToggle from "../component/ThemeToggle";

const Dashboard = () => {
  const { user, theme } = useAppContext();

  const themeNames = {
    light: "Light",
    dark: "Dark",
    blue: "Blue",
    green: "Green",
    red: "Red",
    brown: "Brown",
    yellow: "Yellow",
    orange: "Orange",
    pink: "Pink",
    teal: "Teal",
    rosewood: "Rosewood",
  };

  const cardStyle = {
    backgroundColor: "var(--card-bg)",
    border: "1px solid var(--border-color)",
    color: "var(--text-color)",
    boxShadow: "0 8px 25px var(--shadow-color)",
  };

  const preferences = [
    {
      title: "Profile Information",
      description: "Manage your personal details",
      icon: User,
      link: "/profile",
    },
    {
      title: "Theme Settings",
      description: "Customize your application appearance",
      icon: Palette,
      link: "/settings",
    },
    {
      title: "App Preferences",
      description: "Control your workspace settings",
      icon: Settings,
      link: "/settings",
    },
  ];

  return (
    <main
      className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8"
      style={{
        backgroundColor: "var(--app-bg)",
        color: "var(--text-color)",
      }}
    >
      <div className="mx-auto w-full max-w-7xl space-y-7">

        {/* Welcome Section */}
        <section
          className="relative min-h-[280px] overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12"
          style={{
            background:
              "linear-gradient(120deg, var(--hero-start), var(--hero-middle), var(--hero-end))",
            boxShadow: "0 12px 30px var(--shadow-color)",
          }}
        >
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="absolute -bottom-28 right-1/4 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 max-w-2xl text-white">

            <div className="mb-5 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <Sparkles size={16} />
              Personal Workspace
            </div>

            <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Welcome back, {user?.name || "User"}!
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80 sm:text-base">
              Manage your preferences, customize your workspace,
              and keep everything organized in one place.
            </p>

            <Link
              to="/settings"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-[#542638] transition hover:-translate-y-1 hover:shadow-lg"
            >
              Explore Settings
              <ArrowUpRight size={18} />
            </Link>

          </div>
        </section>

        {/* Overview Section - No Statistics */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold sm:text-2xl">
              Overview
            </h2>

            <p
              className="mt-1 text-sm"
              style={{ color: "var(--muted-color)" }}
            >
              Your personal workspace at a glance.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

            {preferences.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  to={item.link}
                  key={item.title}
                  className="group rounded-2xl p-6 transition duration-300 hover:-translate-y-1"
                  style={cardStyle}
                >
                  <div className="flex items-center justify-between">

                    <div
                      className="rounded-xl p-3"
                      style={{
                        backgroundColor: "var(--soft-accent)",
                        color: "var(--accent-color)",
                      }}
                    >
                      <Icon size={23} />
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                      style={{ color: "var(--muted-color)" }}
                    />

                  </div>

                  <h3 className="mt-5 text-lg font-bold">
                    {item.title}
                  </h3>

                  <p
                    className="mt-2 text-sm leading-6"
                    style={{ color: "var(--muted-color)" }}
                  >
                    {item.description}
                  </p>

                  <p
                    className="mt-5 text-sm font-semibold"
                    style={{ color: "var(--accent-color)" }}
                  >
                    Manage now →
                  </p>

                </Link>
              );
            })}

          </div>
        </section>

        {/* Profile and Quick Settings */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Profile Card */}
          <div
            className="rounded-2xl p-6 lg:col-span-2"
            style={cardStyle}
          >
            <div className="mb-6 flex items-center justify-between">

              <div>
                <h2 className="text-xl font-bold">
                  My Profile
                </h2>

                <p
                  className="mt-1 text-sm"
                  style={{ color: "var(--muted-color)" }}
                >
                  Your personal information
                </p>
              </div>

              <div
                className="rounded-xl p-3"
                style={{
                  backgroundColor: "var(--soft-accent)",
                  color: "var(--accent-color)",
                }}
              >
                <User size={22} />
              </div>

            </div>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-3xl font-bold"
                style={{
                  backgroundColor: "var(--soft-accent)",
                  color: "var(--accent-color)",
                }}
              >
                {(user?.name || "U").charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-bold">
                  {user?.name || "User"}
                </h3>

                <p
                  className="mt-1 break-all text-sm"
                  style={{ color: "var(--muted-color)" }}
                >
                  {user?.email || "No email added"}
                </p>

                <p
                  className="mt-3 text-sm"
                  style={{ color: "var(--muted-color)" }}
                >
                  {user?.about || "Welcome to my personal workspace."}
                </p>
              </div>

              <Link
                to="/profile"
                className="rounded-xl px-5 py-3 text-center text-sm font-semibold transition hover:opacity-80"
                style={{
                  backgroundColor: "var(--soft-accent)",
                  color: "var(--accent-color)",
                }}
              >
                Edit Profile
              </Link>

            </div>
          </div>

          {/* Quick Settings */}
          <div
            className="rounded-2xl p-6"
            style={cardStyle}
          >
            <div className="mb-5 flex items-center gap-3">

              <div
                className="rounded-xl p-3"
                style={{
                  backgroundColor: "var(--soft-accent)",
                  color: "var(--accent-color)",
                }}
              >
                <Settings size={22} />
              </div>

              <div>
                <h2 className="font-bold">
                  Quick Settings
                </h2>

                <p
                  className="text-xs"
                  style={{ color: "var(--muted-color)" }}
                >
                  Customize your app
                </p>
              </div>

            </div>

            <div
              className="border-b py-4"
              style={{ borderColor: "var(--border-color)" }}
            >
              <div className="flex items-center justify-between">

                <span className="text-sm font-medium">
                  Appearance
                </span>

                <Palette
                  size={18}
                  style={{ color: "var(--accent-color)" }}
                />

              </div>

              <p
                className="mt-2 text-sm"
                style={{ color: "var(--muted-color)" }}
              >
                Current theme: {themeNames[theme] || theme}
              </p>

              <div className="mt-3">
                <ThemeToggle />
              </div>
            </div>

            <Link
              to="/settings"
              className="mt-4 flex items-center justify-between rounded-xl p-3 transition hover:opacity-80"
              style={{
                backgroundColor: "var(--soft-accent)",
              }}
            >
              <span className="text-sm font-semibold">
                Manage Preferences
              </span>

              <ArrowUpRight size={18} />
            </Link>

          </div>
        </section>

        {/* Recent Activity */}
        <section
          className="rounded-2xl p-6"
          style={cardStyle}
        >
          <div className="mb-5 flex items-center gap-3">

            <div
              className="rounded-xl p-3"
              style={{
                backgroundColor: "var(--soft-accent)",
                color: "var(--accent-color)",
              }}
            >
              <Clock size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold">
                Recent Activity
              </h2>

              <p
                className="text-sm"
                style={{ color: "var(--muted-color)" }}
              >
                Your latest workspace updates
              </p>
            </div>

          </div>

          <div>
            {[
              "Your profile is ready to customize.",
              "Theme preferences are available.",
              "Welcome to your personal workspace.",
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-3 border-b py-4 last:border-0 last:pb-0"
                style={{ borderColor: "var(--border-color)" }}
              >
                <CheckCircle
                  size={17}
                  style={{ color: "var(--accent-color)" }}
                />

                <p className="min-w-0 flex-1 text-sm">
                  {activity}
                </p>

                <span
                  className="shrink-0 text-xs"
                  style={{ color: "var(--muted-color)" }}
                >
                  Just now
                </span>
              </div>
            ))}
          </div>

        </section>

      </div>
    </main>
  );
};

export default Dashboard;