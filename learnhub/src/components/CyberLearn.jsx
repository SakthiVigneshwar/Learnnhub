import React from "react";
import { Link } from "react-router-dom";

function CyberLearn() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-custom-gray navbar-dark py-3">
        <div className="container-fluid">
          {/* LearnHub (Left Side) */}
          <a className="navbar-brand ms-2" href="#">
            <i className="fas fa-graduation-cap me-2"></i> LearnHub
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
              <Link className="nav-link" to="/cyber-enroll">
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
            <p>Introduction to Cyber Security</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 2</h3>
            <p>Cyber Threats & Attack Vectors</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 3</h3>
            <p>Cryptography Basics</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 4</h3>
            <p>Network Security Fundamentals</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 5</h3>
            <p>Secure Coding Practices</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 6</h3>
            <p>Identity & Access Management</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 7</h3>
            <p>Web Security & Ethical Hacking</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 8</h3>
            <p>Cloud Security Basics</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 9</h3>
            <p>Incident Response & Forensics</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 10</h3>
            <p>Cybersecurity Policies & Compliance</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 11</h3>
            <p>Penetration Testing</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 12</h3>
            <p>Final Project & Certification</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
      </div>
    </>
  );
}

export default CyberLearn;
