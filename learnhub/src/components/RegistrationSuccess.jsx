import React from "react";
import { Link } from "react-router-dom";

function RegistrationSuccess() {
  return (
    <div
      style={{
        fontFamily: "'Arial', sans-serif",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "10px",
          padding: "40px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          maxWidth: "600px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <div
          style={{ fontSize: "80px", color: "#2ecc71", marginBottom: "20px" }}
        >
          <i className="fas fa-check-circle"></i>
        </div>
        <h1 style={{ color: "#2c3e50", marginBottom: "20px" }}>
          Registration Successful!
        </h1>
        <p style={{ color: "#7f8c8d", fontSize: "18px", marginBottom: "30px" }}>
          Thank you for registering with LearnHub. We've received your
          information and will contact you shortly with more details.
        </p>
        <Link
          to="/index"
          style={{
            backgroundColor: "#3498db",
            color: "white",
            padding: "12px 30px",
            borderRadius: "8px",
            textDecoration: "none",
            fontSize: "16px",
            fontWeight: "bold",
            transition: "background-color 0.3s",
          }}
        >
          Back to Home
        </Link>
      </div>
      <div
        style={{
          marginTop: "40px",
          color: "#7f8c8d",
        }}
      >
        <p>&copy; 2025 LearnHub. All Rights Reserved.</p>
      </div>
    </div>
  );
}

export default RegistrationSuccess;
