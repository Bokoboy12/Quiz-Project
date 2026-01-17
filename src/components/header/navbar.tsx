import { Link } from "react-router-dom";
import { useState } from "react";
import LoginModal from "../../pages/home/components/login/loginModal";

import "./navbar.css";

function Navbar() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <section className="header">
        <nav className="navbar">
          <h1>
            <span>Ambisius </span>Academy
          </h1>

          <div className="nav-links">
            <i className="fa fa-times"></i>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              {/* <li>
                <Link
                  to=""
                  className="btn-login"
                  onClick={() => setShowLogin(true)}
                >
                  <span>Login</span>
                </Link>
              </li> */}
            </ul>
          </div>
          <i className="fa fa-bars"></i>
        </nav>
      </section>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </>
  );
}

export default Navbar;
