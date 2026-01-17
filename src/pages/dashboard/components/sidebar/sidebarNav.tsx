import "./sidebarNav.css";

export function SidebarNav() {
  return (
    <section className="section-sidebar">
      <div className="sidebar">
        <div className="user-section">
          <img
            src="https://via.placeholder.com/80"
            alt="User Avatar"
            className="user-avatar"
          />
          <h2 className="user-name">John Doe</h2>
        </div>

        <div className="menu-dashboard">
          <ul>
            <li className="menu-item">Dashboard</li>
          </ul>
        </div>
        <div className="menu-profile">
          <ul>
            <li className="menu-item">Profile</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
