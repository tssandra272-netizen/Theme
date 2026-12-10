
import { useState, useEffect } from "react";

import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Pencil,
  Save,
  X,
  FileText,
} from "lucide-react";

import { useAppContext } from "../context/AppContext";

const Profile = () => {
  const { user, updateUser } = useAppContext();

  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    location: user?.location || "",
    about: user?.about || "",
  });

  // Update form when user changes
  useEffect(() => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      location: user?.location || "",
      about: user?.about || "",
    });
  }, [user]);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Email Validation
  const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  // Phone Validation
  const validatePhone = (phone) => {
    const cleanedPhone = phone.replace(/[\s()-]/g, "");

    return /^\+?[0-9]{7,15}$/.test(cleanedPhone);
  };

  // Save Profile
  const handleSave = () => {
    if (!formData.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!validateEmail(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (
      formData.phone.trim() &&
      !validatePhone(formData.phone.trim())
    ) {
      setError("Please enter a valid phone number.");
      return;
    }

    // Update User Information
    updateUser({
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      location: formData.location.trim(),
      about: formData.about.trim(),
    });

    setEditing(false);
    setError("");

    alert("Profile updated successfully!");
  };

  // Cancel Editing
  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      location: user?.location || "",
      about: user?.about || "",
    });

    setEditing(false);
    setError("");
  };

  // Common Input Style
  const inputStyle =
    "w-full bg-transparent outline-none text-sm disabled:cursor-not-allowed";

  return (
    <div className="theme-page min-h-screen p-4 sm:p-6 lg:p-8">

      {/* PAGE HEADER */}

      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          My Profile
        </h1>

        <p className="theme-muted mt-2">
          Manage your personal and contact information.
        </p>
      </div>

      {/* PROFILE CARD */}

      <div
        className="theme-card w-full max-w-4xl rounded-3xl border p-5 shadow-sm sm:p-8"
        style={{ borderColor: "var(--border-color)" }}
      >

        {/* PROFILE HEADER */}

        <div
          className="flex flex-col gap-5 border-b pb-7 sm:flex-row sm:items-center"
          style={{ borderColor: "var(--border-color)" }}
        >

          <div className="theme-accent flex h-24 w-24 shrink-0 items-center justify-center rounded-full text-4xl font-bold text-white">
            {formData.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              {formData.name || "User"}
            </h2>

            <p className="theme-muted mt-1">
              Personal Account
            </p>

            <p className="theme-accent-text mt-2 text-sm font-medium">
              Profile Information
            </p>
          </div>

        </div>

        {/* CONTACT INFORMATION */}

        <div className="mt-8">

          <h3 className="mb-5 text-lg font-bold">
            Contact Information
          </h3>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            {/* FULL NAME */}

            <div>
              <label className="theme-muted text-sm font-medium">
                Full Name
              </label>

              <div
                className="mt-2 flex items-center gap-3 rounded-xl border p-3"
                style={{ borderColor: "var(--border-color)" }}
              >
                <UserRound
                  size={20}
                  className="theme-accent-text shrink-0"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  disabled={!editing}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputStyle}
                />
              </div>
            </div>

            {/* EMAIL */}

            <div>
              <label className="theme-muted text-sm font-medium">
                Email Address
              </label>

              <div
                className="mt-2 flex items-center gap-3 rounded-xl border p-3"
                style={{ borderColor: "var(--border-color)" }}
              >
                <Mail
                  size={20}
                  className="theme-accent-text shrink-0"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  disabled={!editing}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={inputStyle}
                />
              </div>
            </div>

            {/* PHONE */}

            <div>
              <label className="theme-muted text-sm font-medium">
                Phone Number
              </label>

              <div
                className="mt-2 flex items-center gap-3 rounded-xl border p-3"
                style={{ borderColor: "var(--border-color)" }}
              >
                <Phone
                  size={20}
                  className="theme-accent-text shrink-0"
                />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  disabled={!editing}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className={inputStyle}
                />
              </div>
            </div>

            {/* LOCATION */}

            <div>
              <label className="theme-muted text-sm font-medium">
                Location
              </label>

              <div
                className="mt-2 flex items-center gap-3 rounded-xl border p-3"
                style={{ borderColor: "var(--border-color)" }}
              >
                <MapPin
                  size={20}
                  className="theme-accent-text shrink-0"
                />

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  disabled={!editing}
                  onChange={handleChange}
                  placeholder="Enter your location"
                  className={inputStyle}
                />
              </div>
            </div>

          </div>
        </div>

        {/* ABOUT ME */}

        <div className="mt-8">

          <h3 className="mb-4 text-lg font-bold">
            About Me
          </h3>

          <div
            className="flex items-start gap-3 rounded-xl border p-4"
            style={{ borderColor: "var(--border-color)" }}
          >

            <FileText
              size={20}
              className="theme-accent-text mt-1 shrink-0"
            />

            <textarea
              name="about"
              value={formData.about}
              disabled={!editing}
              onChange={handleChange}
              placeholder="Write something about yourself..."
              rows={4}
              className="w-full resize-none bg-transparent text-sm outline-none disabled:cursor-not-allowed"
            />

          </div>
        </div>

        {/* ERROR MESSAGE */}

        {error && (
          <div className="mt-5 rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-500">
            {error}
          </div>
        )}

        {/* ACTION BUTTONS */}

        <div className="mt-8 flex flex-wrap items-center gap-3">

          {editing ? (
            <>
              {/* SAVE BUTTON */}

              <button
                type="button"
                onClick={handleSave}
                className="theme-accent flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                <Save size={18} />
                Save Changes
              </button>

              {/* CANCEL BUTTON */}

              <button
                type="button"
                onClick={handleCancel}
                className="flex items-center gap-2 rounded-xl border px-6 py-3 font-semibold transition hover:bg-[var(--soft-accent)]"
                style={{ borderColor: "var(--border-color)" }}
              >
                <X size={18} />
                Cancel
              </button>
            </>
          ) : (
            /* EDIT BUTTON */

            <button
              type="button"
              onClick={() => setEditing(true)}
              className="theme-accent flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              <Pencil size={18} />
              Edit Profile
            </button>
          )}

        </div>

      </div>
    </div>
  );
};

export default Profile;
