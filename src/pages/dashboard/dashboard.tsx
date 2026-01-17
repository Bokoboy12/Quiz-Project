import { useNavigate } from "react-router-dom";
import { useState } from "react";
import LogoutModal from "./components/logout";
import SubtestModal from "./components/subtest";
import "./dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState(false);
  const [showSubtest, setShowSubtest] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/", { replace: true });
  };

  const handleStartSubtest = () => {
    setShowSubtest(false);
    alert("Subtest dimulai 🚀");
    // nanti kalau udah ada page:
    // navigate("/subtest");
  };

  return (
    <section className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-actions">
          <button className="btn-primary" onClick={() => setShowSubtest(true)}>
            Subtest
          </button>
          <button className="btn-danger" onClick={() => setShowLogout(true)}>
            Logout
          </button>
        </div>
        {showLogout && (
          <LogoutModal
            onConfirm={handleLogout}
            onCancel={() => setShowLogout(false)}
          />
        )}
        {showSubtest && (
          <SubtestModal
            onConfirm={handleStartSubtest}
            onCancel={() => setShowSubtest(false)}
          />
        )}
      </div>
    </section>
  );
}

export default Dashboard;
