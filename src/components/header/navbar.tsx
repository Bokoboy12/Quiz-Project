import { Link } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  return (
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
              <Link to="/" className="btn-login">
                <span>Login</span>
              </Link>
            </li>
          </ul>
        </div>
        <i className="fa fa-bars"></i>
      </nav>
    </section>
  );
}

export default Navbar;
