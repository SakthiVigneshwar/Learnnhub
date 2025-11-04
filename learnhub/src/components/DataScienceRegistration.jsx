import React, { useState } from "react";

function DataScienceRegistration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
  });
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const dataToSubmit = {
      course: "Data Science Workshop",
      name: formData.name,
      email: formData.email,
      date: formData.preferredDate,
      phone: formData.phone,
    };

    fetch("http://localhost:8080/enrollment/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataToSubmit),
    })
      .then((response) => {
        if (response.ok) {
          setShowSuccessMessage(true);
          setFormData({
            name: "",
            email: "",
            phone: "",
            preferredDate: "",
          });
        } else {
          throw new Error("Error submitting the form");
        }
      })
      .catch((error) => {
        alert("Error submitting the form.");
        console.error(error);
      });
  };

  return (
    <div
      style={{
        background: "url('data1.jpg') no-repeat center center fixed",
        backgroundSize: "cover",
        fontFamily: "'Arial', sans-serif",
        color: "#ecf0f1",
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
            <i className="fas fa-graduation-cap"></i> LearnHub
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
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          borderRadius: "15px",
          boxShadow: "0 4px 25px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h2
          id="course"
          className="form-title"
          style={{
            textAlign: "center",
            fontSize: "2rem",
            fontWeight: 600,
            color: "#2c3e50",
          }}
        >
          Data Science Workshop
        </h2>
        <form id="enrollment-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <br />
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <br />
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="text"
              className="form-control"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          <br />
          <div className="form-group">
            <label htmlFor="preferredDate">Preferred Date</label>
            <input
              type="date"
              className="form-control"
              id="preferredDate"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleChange}
            />
          </div>
          <br />
          <button
            type="submit"
            className="btn"
            style={{
              backgroundColor: "#3498db",
              color: "white",
              fontSize: "1.1rem",
              padding: "12px",
              width: "100%",
              borderRadius: "8px",
            }}
          >
            Register
          </button>
        </form>
        {showSuccessMessage && (
          <p style={{ color: "green", textAlign: "center", marginTop: "10px" }}>
            Registration Successful!
          </p>
        )}
      </div>
    </div>
  );
}

export default DataScienceRegistration;
