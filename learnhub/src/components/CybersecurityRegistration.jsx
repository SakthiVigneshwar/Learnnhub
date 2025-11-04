import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CybersecurityRegistration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const dataToSubmit = {
      course: "Cybersecurity Essentials",
      name: formData.name,
      email: formData.email,
      date: formData.preferredDate,
      phone: formData.phone,
    };

    try {
      const response = await fetch(
        "http://localhost:8080/enrollment/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dataToSubmit),
        }
      );

      if (response.ok) {
        navigate("/reg-success");
      } else {
        alert("Enrollment failed!");
      }
    } catch (error) {
      alert("Enrollment failed!");
      console.error(error);
    }
  };

  return (
    <div
      style={{
        background: "url('cyber.jpg') no-repeat center center fixed",
        backgroundSize: "cover",
        fontFamily: "'Arial', sans-serif",
        color: "#ecf0f1",
        margin: 0,
        padding: 0,
        minHeight: "100vh",
      }}
    >
      {/* Navigation */}
      <nav
        className="navbar navbar-expand-lg navbar-dark py-3"
        style={{ backgroundColor: "#2c3e50" }}
      >
        <div className="container">
          <a
            className="navbar-brand"
            href="/"
            style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#fff" }}
          >
            <i
              className="fas fa-graduation-cap"
              style={{ marginRight: "10px" }}
            ></i>{" "}
            LearnHub
          </a>
        </div>
      </nav>

      {/* Sign Up Form */}
      <div
        className="form-container"
        style={{
          maxWidth: "650px",
          margin: "70px auto",
          padding: "40px",
          backgroundColor: "rgba(255, 255, 255, 0.636)",
          opacity: "90%",
          borderRadius: "15px",
          boxShadow: "0 4px 25px rgba(0, 0, 0, 0.1)",
          transition: "transform 0.3s ease",
        }}
      >
        <h2
          id="course"
          className="form-title"
          style={{
            textAlign: "center",
            fontSize: "2.5rem",
            marginBottom: "30px",
            fontWeight: 600,
            color: "#2c3e50",
          }}
        >
          Cybersecurity Essentials
        </h2>
        <form id="enrollmentForm" onSubmit={handleSubmit}>
          {/* Name Field */}
          <div className="form-group">
            <label
              htmlFor="name"
              style={{ fontSize: "1rem", color: "#2c3e50" }}
            >
              Full Name
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                borderRadius: "8px",
                border: "2px solid #ddd",
                padding: "12px",
                fontSize: "1rem",
                transition: "all 0.3s ease",
              }}
            />
          </div>
          <br />
          {/* Email Field */}
          <div className="form-group">
            <label
              htmlFor="email"
              style={{ fontSize: "1rem", color: "#2c3e50" }}
            >
              Email Address
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                borderRadius: "8px",
                border: "2px solid #ddd",
                padding: "12px",
                fontSize: "1rem",
                transition: "all 0.3s ease",
              }}
            />
          </div>
          <br />
          {/* Phone Number */}
          <div className="form-group">
            <label
              htmlFor="phone"
              style={{ fontSize: "1rem", color: "#2c3e50" }}
            >
              Phone Number
            </label>
            <input
              type="text"
              className="form-control"
              id="phone"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
              style={{
                borderRadius: "8px",
                border: "2px solid #ddd",
                padding: "12px",
                fontSize: "1rem",
                transition: "all 0.3s ease",
              }}
            />
          </div>
          <br />
          {/* Preferred Date */}
          <div className="form-group">
            <label
              htmlFor="preferredDate"
              style={{ fontSize: "1rem", color: "#2c3e50" }}
            >
              {" "}
              Date
            </label>
            <input
              type="date"
              className="form-control"
              id="preferredDate"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleChange}
              style={{
                borderRadius: "8px",
                border: "2px solid #ddd",
                padding: "12px",
                fontSize: "1rem",
                transition: "all 0.3s ease",
              }}
            />
          </div>
          <br />
          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-sky-blue btn-signup"
            style={{
              backgroundColor: "#3498db",
              color: "white",
              fontSize: "1.1rem",
              padding: "12px 20px",
              width: "100%",
              borderRadius: "8px",
              transition: "all 0.3s ease",
            }}
          >
            Register
          </button>
        </form>
      </div>

      {/* Footer */}
      <div
        className="footer"
        style={{
          backgroundColor: "#2c3e50",
          color: "white",
          textAlign: "center",
          padding: "20px 0",
          marginTop: "50px",
        }}
      >
        <p style={{ margin: 0, fontSize: "1rem" }}>
          &copy; 2025 LearnHub. All Rights Reserved.
        </p>
      </div>
    </div>
  );
}

export default CybersecurityRegistration;
