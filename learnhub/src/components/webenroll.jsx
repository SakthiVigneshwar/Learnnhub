import React from "react";
import "../App.css";

import { useNavigate } from "react-router-dom";

const WebDevelopmentCourse = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/index");
  };

  return (
    <div
      style={{
        backgroundImage: "url('/web.jpeg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg bg-custom-gray navbar-dark py-3">
        <div className="container position-relative">
          <a className="navbar-brand" href="#">
            <i className="fas fa-graduation-cap me-2"></i>LearnHub
          </a>
          <button onClick={handleBack} className="btn btn-sky-blue btn-signup">
            Back
          </button>
        </div>
      </nav>

      {/* Course Enrollment Section */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="card course-card text-white">
                <div className="card-body">
                  <h1 className="card-title text-center mb-4">
                    Web Development
                  </h1>
                  <br />
                  <br />
                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-success fw-bold">Free</span>
                    <span className="text-info">4 Weeks</span>
                  </div>
                  <p className="card-text mb-4">
                    Discover how to become a web developer.
                  </p>
                  <div className="d-flex justify-content-center mb-4">
                    <a href="/web-learn" className="btn btn-sky-blue btn-lg">
                      Start Learning
                    </a>
                  </div>
                  <h3 className="mb-3">Course Overview</h3>
                  <ul className="list-unstyled">
                    <li>
                      <i className="fas fa-check-circle text-success me-2"></i>{" "}
                      4 week of self-paced video lessons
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
      <footer className="bg-custom-gray text-white py-4">
        <div className="container text-center">
          <p className="mb-0">&copy; 2025 LearnHub. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default WebDevelopmentCourse;
