import React from "react";
import { useNavigate } from "react-router-dom";

function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="container">
        <h1 className="display-4 fw-bold mb-4">Discover, Learn, and Grow</h1>
        <p className="lead mb-5">
          Unlock your potential with expert-led courses and interactive
          workshops
        </p>
        <div className="d-flex justify-content-center gap-3">
          <a href="#courses" className="btn btn-sky-blue btn-lg">
            Explore Courses <i className="fas fa-arrow-right ms-2"></i>
          </a>
          <button
            onClick={() => navigate("/workshops")}
            className="btn btn-outline-light btn-lg"
          >
            Upcoming Workshops
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
