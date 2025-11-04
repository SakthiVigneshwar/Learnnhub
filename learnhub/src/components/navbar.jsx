import React from "react";
function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-custom-gray navbar-dark py-3">
      <div className="container">
        <a className="navbar-brand" href="#">
          <i className="fas fa-graduation-cap me-2"></i>LearnHub
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#courses">
                Courses
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/workshops">
                Workshops
              </a>
            </li>
          </ul>
        </div>
      </div>
      <a href="/" className="btn btn-sky-blue btn-signup">
        Log Out
      </a>
    </nav>
  );
}

export default Navbar;
