
import { NavLink } from 'react-router-dom';

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `nav-link px-3 py-2 rounded-2 ${
      isActive
        ? 'active fw-bold text-white bg-primary'
        : 'text-white-50'
    }`;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top">
      <div className="container">

        <NavLink className="navbar-brand fw-bold fs-4" to="/">
          MiniStore<span className="text-info">.</span>
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div  className="collapse navbar-collapse"  id="mainNavbar">

            <div className="navbar-nav ms-auto gap-lg-2 py-2 py-lg-0">

                <NavLink to="/" end className={navLinkClass}>
                  Home
                </NavLink>

                <NavLink to="/products" className={navLinkClass}>
                  Products
                </NavLink>

                <NavLink to="/about" className={navLinkClass}>
                  About
                </NavLink>

                <NavLink to="/contact" className={navLinkClass}>
                  Contact
                </NavLink>

            </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
