import { Link } from "react-router-dom";
import { useState } from "react";
import LoginModal from "../loginModal";

import "./navbar.css";

function Navbar() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <section className="header">
        <nav className="navbar">
          <h1>
            <span>AmbisMini </span>Quiz.
          </h1>

          <div className="nav-links">
            <i className="fa fa-times"></i>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/">About</Link>
              </li>
              <li>
                  <Link
                    to=""
                    className="btn-login"
                    onClick={() => setShowLogin(true)}
                  >
                    <span>Login</span>
                  </Link>
              </li>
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
