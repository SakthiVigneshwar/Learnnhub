import React from "react";
import { Link } from "react-router-dom";

function CcnLearn() {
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
              <Link className="nav-link" to="/ccn-enroll">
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
            <p>Introduction to Computer Networks</p>
            <p>1.1 Basics of Networking</p>
            <p>1.2 Types of Networks</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 2</h3>
            <p>Network Models</p>
            <p>2.1 OSI Model</p>
            <p>2.2 TCP/IP Model</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 3</h3>
            <p>Networking Hardware</p>
            <p>3.1 Switches and Routers</p>
            <p>3.2 Network Topologies</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 4</h3>
            <p>IP Addressing</p>
            <p>4.1 IPv4 and IPv6</p>
            <p>4.2 Subnetting</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 5</h3>
            <p>Network Protocols</p>
            <p>5.1 HTTP, FTP, SMTP</p>
            <p>5.2 DNS and DHCP</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 6</h3>
            <p>Wireless and Mobile Networks</p>
            <p>6.1 Wi-Fi Standards</p>
            <p>6.2 Mobile Networking</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 7</h3>
            <p>Network Security</p>
            <p>7.1 Encryption and Firewalls</p>
            <p>7.2 VPNs and Secure Connections</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
        <div className="lesson d-flex justify-content-between align-items-center">
          <div>
            <h3>Week 8</h3>
            <p>Cloud and Future Networking</p>
            <p>8.1 Cloud Networking</p>
            <p>8.2 IoT and Future Trends</p>
          </div>
          <button className="btn btn-sky-blue">Start</button>
        </div>
      </div>
    </>
  );
}

export default CcnLearn;
