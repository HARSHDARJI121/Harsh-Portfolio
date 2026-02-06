import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "About", path: "#about" },
    { name: "Skills", path: "#skills" },
    { name: "Projects", path: "#projects" },
    { name: "Certificates", path: "#certificates" },
    { name: "Contact", path: "#contact" },
  ];

  return (
    <>
      <header className="nav-wrapper">
        <div className="nav-inner">
          {/* Logo */}
          <Link to="/" className="nav-brand">
            Harsh Darji <span></span>
          </Link>

          {/* Desktop Menu */}
          <nav className="nav-links">
            {links.map((link) => (
              <a key={link.name} href={link.path}>
                {link.name}
              </a>
            ))}
            {/* <Link to="/admin-login" className="nav-btn">
              Admin
            </Link> */}
          </nav>

          {/* Mobile Toggle */}
          <div
            className={`menu-toggle ${open ? "open" : ""}`}
            onClick={() => setOpen(!open)}
          >
            <span></span>
            <span></span>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${open ? "show" : ""}`}>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.path}
            onClick={() => setOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <Link to="/admin-login" className="drawer-btn">
          Admin Login
        </Link>
      </div>
    </>
  );
};

export default Navbar;
