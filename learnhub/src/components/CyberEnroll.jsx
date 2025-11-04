import React from "react";
import { Link } from "react-router-dom";

const CyberEnroll = () => {
  return (
    <div
      style={{
        backgroundImage: "url('/cyberenroll.jpeg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        fontFamily: "'Arial', sans-serif",
        color: "#2c3e50",
        margin: 0,
        padding: 0,
        minHeight: "100vh",
      }}
    >
      {/* Navigation */}
      <nav
        className="navbar navbar-expand-lg bg-custom-gray navbar-dark py-3"
        style={{ position: "relative", backgroundColor: "#2c3e50" }}
      >
        <div className="container">
          <Link className="navbar-brand" to="#">
            <i className="fas fa-graduation-cap me-2"></i>LearnHub
          </Link>
        </div>
        {/* Back Button */}
        <Link
          to="/index"
          className="btn btn-sky-blue"
          style={{
            position: "absolute",
            top: "15px",
            right: "15px",
            zIndex: 9999,
            backgroundColor: "#3498db",
            color: "white",
            transition: "all 0.3s ease",
          }}
        >
          Back
        </Link>
      </nav>

      {/* Course Enrollment Section */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div
                className="card text-white"
                style={{
                  backgroundColor: "rgba(0, 0, 0, 0.649)",
                  border: "none",
                  borderRadius: "10px",
                  transition: "all 0.3s ease",
                }}
              >
                <div className="card-body" style={{ padding: "2rem" }}>
                  <h1 className="card-title text-center mb-4">
                    Cyber Security
                  </h1>
                  <br />
                  <br />
                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-success fw-bold">Free</span>
                    <span className="text-info">12 Weeks</span>
                  </div>
                  <p className="card-text mb-4">
                    Discover the potential of CYBER
                  </p>
                  <div className="d-flex justify-content-center mb-4">
                    <Link
                      to="/cyber-learn"
                      className="btn btn-lg"
                      style={{
                        backgroundColor: "#3498db",
                        color: "white",
                        transition: "all 0.3s ease",
                      }}
                    >
                      Start Learning
                    </Link>
                  </div>
                  <h3 className="mb-3">Course Overview</h3>
                  <ul className="list-unstyled">
                    <li>
                      <i className="fas fa-check-circle text-success me-2"></i>{" "}
                      12 week of self-paced video lessons
                    </li>
                    <li>
                      <i className="fas fa-check-circle text-success me-2"></i>{" "}
                      Completion certificate awarded on course completion
                    </li>
                    <li>
                      <i className="fas fa-check-circle text-success me-2"></i>{" "}
                      90 days access to your free course
                    </li>
                    <li>
                      <i className="fas fa-check-circle text-success me-2"></i>{" "}
                      Beginner course level
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <br />
      <br />
      <br />

      {/* Footer */}
      <footer
        className="py-4"
        style={{ backgroundColor: "#2c3e50", color: "white" }}
      >
        <div className="container text-center">
          <p className="mb-0">&copy; 2025 LearnHub. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default CyberEnroll;
