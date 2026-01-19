import { useNavigate } from "react-router-dom";
import { useState } from "react";
import LogoutModal from "./components/logout";
import "./dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/", { replace: true });
  };

  return (
    <section className="dashboard-page">
      <div className="dashboard-container"></div>
      {showLogout && (
        <LogoutModal
          onConfirm={handleLogout}
          onCancel={() => setShowLogout(false)}
        />
      )}
    </section>
  );
}

export default Dashboard;
