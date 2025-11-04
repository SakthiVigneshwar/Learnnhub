import React, { useState, useEffect } from "react";
import "../App.css";

// Importing images
import logoImg from "../assets/logo.jpeg";
import qrImg from "../assets/QR.jpg";

const PaymentPage = () => {
  const [email, setEmail] = useState("");
  const [paymentId, setPaymentId] = useState("");
  const [utrId, setUtrId] = useState("");
  const [status, setStatus] = useState("idle");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, paymentId, utrId }),
      });

      if (response.ok) {
        setStatus("submitted");
      } else {
        alert("❌ Failed to submit payment info.");
      }
    } catch (error) {
      console.error("Error submitting payment:", error);
      alert("⚠️ Error submitting payment.");
    } finally {
      setLoading(false);
    }
  };

  const checkVerificationStatus = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/payments/status/${paymentId}`
      );
      const data = await response.json();
      if (data.verified) {
        setStatus("verified");
      }
    } catch (error) {
      console.error("Error checking status:", error);
    }
  };

  useEffect(() => {
    let interval = null;
    if (status === "submitted") {
      interval = setInterval(() => {
        checkVerificationStatus();
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [status, paymentId]);

  return (
    <div className="payment-wrapper">
      <div className="payment-card">
        <img src={logoImg} alt="Logo" className="logo-img" />

        <h2>Scan & Pay via QR</h2>

        <div className="qr-section">
          <img src={qrImg} alt="Scan QR to Pay" className="qr-img" />
        </div>

        <form onSubmit={handleSubmit} className="payment-form">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Enter your Payment ID"
            value={paymentId}
            onChange={(e) => setPaymentId(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Enter UTR ID"
            value={utrId}
            onChange={(e) => setUtrId(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Payment Info"}
          </button>
        </form>

        {status === "submitted" && (
          <div className="payment-status">
            <p>🕒 Waiting for admin to verify your payment...</p>
          </div>
        )}

        {status === "verified" && (
          <div className="payment-verified">
            ✅ Payment Verified! Thank you 🎉
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
