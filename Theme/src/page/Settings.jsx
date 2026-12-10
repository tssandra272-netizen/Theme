import { useState } from "react";

import { useAppContext } from "../context/AppContext";

import ThemeManagement from "../component/ThemeManagement";

const Settings = () => {
  const {
    user,
    updateUser,
    resetPreferences,
  } = useAppContext();

  const [name, setName] = useState(user.name);

  // Update name
  const handleNameUpdate = () => {
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    updateUser(name.trim());

    alert("Name updated successfully!");
  };

  // Reset preferences
  const handleReset = () => {
    resetPreferences();
    setName("Sandra");
  };

  return (
    <div className="theme-page min-h-screen p-6 md:p-10">

      <div className="max-w-5xl mx-auto">

        {/* Page Heading */}
        <h1 className="text-3xl font-bold mb-2">
          Settings
        </h1>

        <p className="text-sm opacity-70 mb-8">
          Manage your application preferences.
        </p>

        {/* Theme Management */}
        <div className="mb-6">
          <ThemeManagement />
        </div>

        {/* Profile Settings */}
        <div className="theme-card rounded-2xl p-6 shadow-md mb-6">

          <h2 className="text-xl font-semibold mb-4">
            Profile Settings
          </h2>

          <label className="block text-sm font-medium mb-2">
            Display Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 mb-4"
          />

          <button
            onClick={handleNameUpdate}
            className="theme-button px-6 py-3 rounded-xl font-semibold"
          >
            Update Name
          </button>

        </div>

        {/* Reset Preferences */}
        <div className="theme-card rounded-2xl p-6 shadow-md">

          <h2 className="text-xl font-semibold mb-3">
            Reset Preferences
          </h2>

          <p className="text-sm opacity-70 mb-4">
            Reset your theme and profile details
            to their default values.
          </p>

          <button
            onClick={handleReset}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold"
          >
            Reset Preferences
          </button>

        </div>

      </div>

    </div>
  );
};

export default Settings;