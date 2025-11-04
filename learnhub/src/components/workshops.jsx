import React from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";
const Workshops = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/index");
  };
  return (
    <>
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-custom-gray">
        <div className="container">
          <a className="navbar-brand" href="/index.html">
            LearnHub
          </a>
          {/* className="btn btn-sky-blue" */}
          <button onClick={handleBack} className="btn btn-sky-blue">
            Back
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container text-center">
          <h1 className="display-4">Upcoming Workshops</h1>
          <p className="lead">
            Join our hands-on workshops and learn from industry experts!
          </p>
          <a href="#workshops" className="btn btn-light btn-lg">
            Explore Workshops
          </a>
        </div>
      </section>

      {/* Workshops Section */}
      <section className="py-5" id="workshops">
        <div className="container">
          <div className="row g-4">
            {/* Workshop 1 */}
            <div className="col-md-4">
              <div className="card course-card text-white">
                <div className="card-body text-center">
                  <div className="mb-3 display-6">🌐</div>
                  <h3 className="card-title">Web Development Bootcamp</h3>
                  <p className="card-text">
                    A 4-day immersive bootcamp to kickstart your career in web
                    development. Learn HTML, CSS, and JavaScript!
                  </p>
                  <p>
                    <strong>Dates:</strong> April 10-13, 2025
                  </p>
                  <a href="web-reg" className="btn btn-sky-blue">
                    Register Now
                  </a>
                </div>
              </div>
            </div>

            {/* Workshop 2 */}
            <div className="col-md-4">
              <div className="card course-card text-white">
                <div className="card-body text-center">
                  <div className="mb-3 display-6">📊</div>
                  <h3 className="card-title">Data Science for Beginners</h3>
                  <p className="fw-bold text-warning">(OFFLINE)</p>
                  <p className="card-text">
                    Get hands-on experience with Python, Pandas, and Machine
                    Learning in this 5-day workshop.
                  </p>
                  <p>
                    <strong>Dates:</strong> May 5-9, 2025
                  </p>
                  <a href="/data-reg" className="btn btn-sky-blue">
                    Register Now
                  </a>
                </div>
              </div>
            </div>

            {/* Workshop 3 */}
            <div className="col-md-4">
              <div className="card course-card text-white">
                <div className="card-body text-center">
                  <div className="mb-3 display-6">🔐</div>
                  <h3 className="card-title">Cybersecurity Essentials</h3>
                  <p className="card-text">
                    A comprehensive workshop on cybersecurity fundamentals,
                    threat mitigation, and best practices for digital safety.
                  </p>
                  <p>
                    <strong>Dates:</strong> June 15-17, 2025
                  </p>
                  <a href="cyber-reg" className="btn btn-sky-blue">
                    Register Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-3 bg-custom-gray text-white">
        <p>&copy; 2025 LearnHub. All Rights Reserved.</p>
      </footer>
    </>
  );
};

export default Workshops;
