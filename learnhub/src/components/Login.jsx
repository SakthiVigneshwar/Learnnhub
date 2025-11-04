import React, { useState } from "react";
import "../App.css";

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });

  const toggleForm = () => {
    setIsSignUp((prev) => !prev);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password } = formData;

    if (!email || !password || (isSignUp && !name)) {
      alert("All fields are required!");
      return;
    }

    const url = isSignUp
      ? "http://localhost:8080/auth/signup"
      : "http://localhost:8080/auth/signin";

    const payload = isSignUp ? { name, email, password } : { email, password };

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (result.status === "success") {
        window.location.href = result.redirectUrl;
      } else {
        alert(result.message);
      }
    } catch (err) {
      alert("Error connecting to server.");
    }
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #2c3e50 0%, #3498db 100%)",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Roboto, sans-serif",
      }}
    >
      <div className="form-container">
        <h2 className="form-title">{isSignUp ? "Sign Up" : "Sign In"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>
          {isSignUp && (
            <div className="form-group mb-3">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
            </div>
          )}
          <div className="form-group mb-4">
            <label>Password</label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="btn btn-custom">
            {isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>
        <button className="toggle-btn" onClick={toggleForm}>
          {isSignUp
            ? "Already have an account? Sign In"
            : "Don't have an account? Sign Up"}
        </button>
      </div>
    </div>
  );
};

export default Login;
