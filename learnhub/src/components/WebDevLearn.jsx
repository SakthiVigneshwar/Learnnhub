import React from "react";
import { Link } from "react-router-dom";

function WebDevLearn() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-custom-gray navbar-dark py-3">
        <div className="container-fluid">
          {/* LearnHub (Left Side) */}
          <a className="navbar-brand ms-2" href="#">
            <i className="fas fa-code me-2"></i> WebDevHub
          </a>

          {/* Navbar Toggle Button for Mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Move navbar items to the right */}
          <ul className="navbar-nav ms-auto">
            <li className="nav-item me-3">
              <Link className="nav-link" to="/webdev-enroll">
                <b>HOME</b>
              </Link>
            </li>
            <li className="nav-item me-3">
              <Link className="nav-link" to="#">
                <b>LEARN</b>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/certify">
                <b>CERTIFY</b>
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <div className="container">
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 1</h3>
            <p>HTML Fundamentals</p>
            <p>1.1 HTML Structure and Syntax</p>
            <p>1.2 Semantic Elements</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 2</h3>
            <p>CSS Styling</p>
            <p>2.1 Selectors and Properties</p>
            <p>2.2 Layouts and Flexbox</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 3</h3>
            <p>JavaScript Basics</p>
            <p>3.1 Variables and Functions</p>
            <p>3.2 DOM Manipulation</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 4</h3>
            <p>JavaScript Advanced</p>
            <p>4.1 Promises and Async</p>
            <p>4.2 ES6+ Features</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 5</h3>
            <p>Responsive Design</p>
            <p>5.1 Media Queries</p>
            <p>5.2 CSS Frameworks</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 6</h3>
            <p>Frontend Frameworks</p>
            <p>6.1 React Basics</p>
            <p>6.2 State Management</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 7</h3>
            <p>Backend Basics</p>
            <p>7.1 Node.js and Express</p>
            <p>7.2 RESTful APIs</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 8</h3>
            <p>Deployment and Performance</p>
            <p>8.1 Hosting and Deployment</p>
            <p>8.2 Performance Optimization</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
      </div>
    </>
  );
}

export default WebDevLearn;
