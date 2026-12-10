
import { useState } from "react";

import {
  Bell,
  Search,
  ChevronDown,
  X,
  Check,
  CheckCheck,
  LayoutDashboard,
  User,
  Settings,
  Trash2,
} from "lucide-react";

import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user } = useAppContext();
  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [notificationOpen, setNotificationOpen] = useState(false);

  // Notification Data
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Welcome to NovaSpace!",
      message: "Your personal workspace is ready.",
      time: "Just now",
      read: false,
    },
    {
      id: 2,
      title: "Profile Update",
      message: "You can customize your profile.",
      time: "5 minutes ago",
      read: false,
    },
    {
      id: 3,
      title: "Theme Available",
      message: "Explore different themes in Settings.",
      time: "10 minutes ago",
      read: false,
    },
  ]);

  // Application Pages
  const pages = [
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

  // Search Filter
  const filteredPages = pages.filter((page) =>
    page.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Unread Notification Count
  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  // Navigate to Search Result
  const handleSearch = (page) => {
    navigate(page.path);
    setSearchOpen(false);
    setSearchTerm("");
  };

  // Mark Single Notification as Read
  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, read: true }
          : item
      )
    );
  };

  // Mark All Notifications as Read
  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({
        ...item,
        read: true,
      }))
    );
  };

  // Delete Notification
  const deleteNotification = (id) => {
    setNotifications((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <header className="sticky top-0 z-40 flex h-[82px] w-full items-center justify-between border-b border-[var(--border-color)] bg-[var(--card-bg)]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-9">

      {/* LEFT SECTION - PAGE TITLE */}

      <div className="min-w-0">
        <h2 className="text-xl font-bold tracking-tight">
          Workspace
        </h2>

        <p className="theme-muted text-xs">
          Manage your personal experience
        </p>
      </div>

      {/* RIGHT SECTION - ACTIONS */}

      <div className="flex shrink-0 items-center gap-3 sm:gap-5 lg:gap-6">

        {/* SEARCH */}

        <div className="relative">
          <button
            aria-label="Search"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setNotificationOpen(false);
              setSearchTerm("");
            }}
            className="theme-muted flex h-10 w-10 items-center justify-center rounded-xl transition hover:bg-[var(--soft-accent)] hover:text-[var(--accent-color)]"
          >
            {searchOpen ? (
              <X size={20} />
            ) : (
              <Search size={20} />
            )}
          </button>

          {searchOpen && (
            <div className="absolute right-0 top-12 z-50 w-[280px] rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 shadow-xl sm:w-[320px]">

              <h3 className="mb-3 font-bold">
                Search Pages
              </h3>

              <div className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] px-3">

                <Search
                  size={18}
                  className="theme-muted"
                />

                <input
                  autoFocus
                  type="text"
                  placeholder="Search dashboard, profile..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />

                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    aria-label="Clear search"
                  >
                    <X
                      size={16}
                      className="theme-muted"
                    />
                  </button>
                )}
              </div>

              <div className="mt-3 space-y-1">

                {filteredPages.length > 0 ? (
                  filteredPages.map((page) => {
                    const Icon = page.icon;

                    return (
                      <button
                        key={page.path}
                        onClick={() => handleSearch(page)}
                        className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:bg-[var(--soft-accent)]"
                      >
                        <Icon
                          size={19}
                          className="theme-accent-text"
                        />

                        <span className="text-sm font-medium">
                          {page.name}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <p className="theme-muted p-3 text-center text-sm">
                    No pages found.
                  </p>
                )}

              </div>
            </div>
          )}
        </div>

        {/* NOTIFICATIONS */}

        <div className="relative">

          <button
            aria-label="Notifications"
            onClick={() => {
              setNotificationOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            className="theme-muted relative flex h-10 w-10 items-center justify-center rounded-xl transition hover:bg-[var(--soft-accent)] hover:text-[var(--accent-color)]"
          >
            <Bell size={20} />

            {unreadCount > 0 && (
              <span className="absolute right-0 top-0 flex h-5 min-w-5 -translate-y-1/4 translate-x-1/4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white ring-2 ring-[var(--card-bg)]">
                {unreadCount}
              </span>
            )}
          </button>

          {notificationOpen && (
            <div className="absolute right-0 top-12 z-50 w-[290px] rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 shadow-xl sm:w-[350px]">

              {/* HEADER */}

              <div className="mb-4 flex items-center justify-between gap-2">

                <div>
                  <h3 className="font-bold">
                    Notifications
                  </h3>

                  <p className="theme-muted mt-1 text-xs">
                    {unreadCount} unread notifications
                  </p>
                </div>

                <button
                  onClick={markAllAsRead}
                  disabled={unreadCount === 0}
                  className="theme-accent-text flex items-center gap-1 text-xs font-semibold transition hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <CheckCheck size={15} />
                  Mark all read
                </button>

              </div>

              {/* NOTIFICATION LIST */}

              <div className="max-h-[320px] space-y-2 overflow-y-auto">

                {notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-start gap-3 rounded-xl p-3 transition hover:bg-[var(--soft-accent)] ${
                      !item.read
                        ? "bg-[var(--soft-accent)]"
                        : ""
                    }`}
                  >

                    {/* CONTENT */}

                    <button
                      onClick={() => markAsRead(item.id)}
                      className="flex min-w-0 flex-1 items-start gap-3 text-left"
                    >

                      <div className="theme-accent flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                        {item.read ? (
                          <Check size={17} />
                        ) : (
                          <Bell size={17} />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">

                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-semibold">
                            {item.title}
                          </h4>

                          {!item.read && (
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-color)]" />
                          )}
                        </div>

                        <p className="theme-muted mt-1 text-xs leading-5">
                          {item.message}
                        </p>

                        <p className="theme-muted mt-2 text-[10px]">
                          {item.time}
                        </p>

                      </div>

                    </button>

                    {/* DELETE */}

                    <button
                      onClick={() =>
                        deleteNotification(item.id)
                      }
                      aria-label="Delete notification"
                      title="Delete notification"
                      className="shrink-0 rounded-lg p-2 text-red-500 transition hover:bg-red-500/10"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>
                ))}

              </div>

              {/* EMPTY STATE */}

              {notifications.length === 0 && (
                <div className="py-8 text-center">

                  <Bell
                    size={28}
                    className="theme-muted mx-auto mb-2"
                  />

                  <p className="theme-muted text-sm">
                    No notifications available.
                  </p>

                </div>
              )}

            </div>
          )}

        </div>

        {/* DIVIDER */}

        <div className="hidden h-9 w-px bg-[var(--border-color)] sm:block" />

        {/* USER PROFILE */}

        <button
          onClick={() => navigate("/profile")}
          className="flex shrink-0 items-center gap-2 transition hover:opacity-80 sm:gap-3"
        >

          {/* AVATAR */}

          <div className="theme-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold shadow-md">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          {/* USER DETAILS */}

          <div className="hidden text-left sm:block">

            <p className="text-sm font-bold">
              {user?.name || "User"}
            </p>

            <p className="theme-muted text-xs">
              User Account
            </p>

          </div>

          <ChevronDown
            size={16}
            className="theme-muted hidden sm:block"
          />

        </button>

      </div>
    </header>
  );
};

export default Navbar;
