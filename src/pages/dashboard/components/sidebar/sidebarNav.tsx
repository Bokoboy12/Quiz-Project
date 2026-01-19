import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHome } from "react-icons/fa";

import LogoutModal from "../../components/logout";
import "./sidebarNav.css";

export function SidebarNav() {
  // open menu sidebar
  const [subtest, setSubtest] = useState(false);
  const [profile, setProfile] = useState(false);

  // logout function
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/", { replace: true });
  };

  return (
    <section className="section-sidebar">
      {/* Sidebar image user */}
      <div className="sidebar-container">
        <div className="user-section">
          <h1>Ambisius Quiz</h1>
        </div>

        {/* Sidebar menu Dashboard */}
        <div className="menu-sidebar">
          <div className="item">
            <i className="fa-icons">
              <FaHome />
            </i>
            <span>Home page</span>
          </div>

          {/* Sidebar menu Settings Profile */}
          <div className="item-sidebar">
            <div className="menu-item" onClick={() => setProfile(!profile)}>
              <span>Settings Profile</span>
              <span className={`arrow ${profile ? "open" : ""}`}>▾</span>
            </div>

            <div className={`submenu ${profile ? "open" : ""}`}>
              <a>Profile</a>
              <a>Edit Profile</a>
              <a>Change Password</a>
            </div>
            <button className="btn-logout" onClick={() => setShowLogout(true)}>
              Logout
            </button>
          </div>

          {/* Sidebar menu subtest */}
          <div className="item-sidebar">
            <div className="menu-item" onClick={() => setSubtest(!subtest)}>
              <span>Subtest</span>
              <span className={`arrow ${subtest ? "open" : ""}`}>▾</span>
            </div>

            <div className={`submenu ${subtest ? "open" : ""}`}>
              <a>List Subtest</a>
              <a>History</a>
            </div>
          </div>
        </div>
      </div>
      {showLogout && (
        <LogoutModal
          onConfirm={handleLogout}
          onCancel={() => setShowLogout(false)}
        />
      )}
    </section>
  );
}
