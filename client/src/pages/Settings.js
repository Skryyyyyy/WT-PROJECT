import React, { useState } from "react";
import {
  FiUser,
  FiLock,
  FiKey,
  FiBell,
  FiMoon,
  FiSun,
  FiSave,
} from "react-icons/fi";
import Navbar from "../components/Navbar";
import "./Settings.css";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [darkMode, setDarkMode] = useState(true);
  const [profile, setProfile] = useState({
    username: "admin",
    email: "admin@example.com",
    fullName: "Administrator",
  });
  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  const [notifications, setNotifications] = useState({
    email: true,
    slack: false,
    discord: true,
  });
  const [sshKey] = useState(
    "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQC... user@example.com"
  );

  const handleSaveProfile = () => {
    alert("Profile saved successfully!");
  };

  const handleChangePassword = () => {
    if (password.new !== password.confirm) {
      alert("Passwords do not match!");
      return;
    }
    alert("Password changed successfully!");
    setPassword({ current: "", new: "", confirm: "" });
  };

  const handleSaveNotifications = () => {
    alert("Notification preferences saved!");
  };

  return (
    <>
      <Navbar />
      <div className="settings-container">
        <div className="settings-header">
          <h1>Settings</h1>
          <p>Manage your account and preferences</p>
        </div>

        <div className="settings-layout">
          <div className="settings-sidebar">
            <button
              className={activeTab === "profile" ? "active" : ""}
              onClick={() => setActiveTab("profile")}
            >
              <FiUser /> Profile
            </button>
            <button
              className={activeTab === "password" ? "active" : ""}
              onClick={() => setActiveTab("password")}
            >
              <FiLock /> Password
            </button>
            <button
              className={activeTab === "ssh" ? "active" : ""}
              onClick={() => setActiveTab("ssh")}
            >
              <FiKey /> SSH Keys
            </button>
            <button
              className={activeTab === "notifications" ? "active" : ""}
              onClick={() => setActiveTab("notifications")}
            >
              <FiBell /> Notifications
            </button>
            <button
              className={activeTab === "appearance" ? "active" : ""}
              onClick={() => setActiveTab("appearance")}
            >
              {darkMode ? <FiMoon /> : <FiSun />} Appearance
            </button>
          </div>

          <div className="settings-content">
            {activeTab === "profile" && (
              <div className="settings-section">
                <h2>Profile Settings</h2>
                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    value={profile.username}
                    onChange={(e) =>
                      setProfile({ ...profile, username: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) =>
                      setProfile({ ...profile, fullName: e.target.value })
                    }
                  />
                </div>
                <button className="btn-primary" onClick={handleSaveProfile}>
                  <FiSave /> Save Changes
                </button>
              </div>
            )}

            {activeTab === "password" && (
              <div className="settings-section">
                <h2>Change Password</h2>
                <div className="form-group">
                  <label>Current Password</label>
                  <input
                    type="password"
                    value={password.current}
                    onChange={(e) =>
                      setPassword({ ...password, current: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    value={password.new}
                    onChange={(e) =>
                      setPassword({ ...password, new: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    value={password.confirm}
                    onChange={(e) =>
                      setPassword({ ...password, confirm: e.target.value })
                    }
                  />
                </div>
                <button className="btn-primary" onClick={handleChangePassword}>
                  <FiLock /> Change Password
                </button>
              </div>
            )}

            {activeTab === "ssh" && (
              <div className="settings-section">
                <h2>SSH Keys</h2>
                <p className="section-description">
                  Your SSH public key for Git operations
                </p>
                <div className="ssh-key-container">
                  <code>{sshKey}</code>
                </div>
                <button className="btn-secondary">
                  <FiKey /> Generate New Key
                </button>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="settings-section">
                <h2>Notification Preferences</h2>
                <div className="toggle-group">
                  <div className="toggle-item">
                    <div>
                      <h3>Email Notifications</h3>
                      <p>Receive workflow updates via email</p>
                    </div>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={notifications.email}
                        onChange={(e) =>
                          setNotifications({
                            ...notifications,
                            email: e.target.checked,
                          })
                        }
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="toggle-item">
                    <div>
                      <h3>Slack Notifications</h3>
                      <p>Send alerts to Slack channels</p>
                    </div>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={notifications.slack}
                        onChange={(e) =>
                          setNotifications({
                            ...notifications,
                            slack: e.target.checked,
                          })
                        }
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="toggle-item">
                    <div>
                      <h3>Discord Notifications</h3>
                      <p>Post updates to Discord servers</p>
                    </div>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={notifications.discord}
                        onChange={(e) =>
                          setNotifications({
                            ...notifications,
                            discord: e.target.checked,
                          })
                        }
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>
                <button
                  className="btn-primary"
                  onClick={handleSaveNotifications}
                >
                  <FiSave /> Save Preferences
                </button>
              </div>
            )}

            {activeTab === "appearance" && (
              <div className="settings-section">
                <h2>Appearance</h2>
                <div className="toggle-group">
                  <div className="toggle-item">
                    <div>
                      <h3>Dark Mode</h3>
                      <p>Use dark theme across the application</p>
                    </div>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={darkMode}
                        onChange={(e) => setDarkMode(e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>
                <button className="btn-primary">
                  <FiSave /> Save Appearance
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Settings;
