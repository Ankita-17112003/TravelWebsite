import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const scrollTopAndClose = () => {
    window.scrollTo(0, 0); // Scroll to top

    // Navbar collapse (mobile menu) close
    const nav = document.querySelector(".navbar-collapse");
    if (nav && nav.classList.contains("show")) {
      nav.classList.remove("show");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top">
      <div className="container">

        <Link className="navbar-brand d-flex align-items-center" to="/" onClick={scrollTopAndClose}>
          <img
            src="assets/logo.png.webp"
            alt="logo"
            width="150"
            height="50"
            className="me-2"
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fs-5">

            <li className="nav-item mx-2">
              <Link className="nav-link active" to="/" onClick={scrollTopAndClose}>
                Home
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link className="nav-link" to="/about" onClick={scrollTopAndClose}>
                About
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link className="nav-link" to="/destination" onClick={scrollTopAndClose}>
                Destination
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link className="nav-link" to="/contact" onClick={scrollTopAndClose}>
                Contact
              </Link>
            </li>
          </ul>

          <form className="d-flex ms-lg-3 mt-3 mt-lg-0" role="search">
            <input
              className="form-control me-2 rounded-pill"
              type="search"
              placeholder="Search Destination"
              aria-label="Search"
            />
            <button className="btn btn-outline-primary rounded-pill" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
