// components/BiasDetector.jsx
import React, { useState } from "react";
import "../styles/spinner.css";
import "../styles/home.css";

function BiasDetector() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error("Error fetching prediction:", err);
      setResult({ prediction: "Error: Could not connect to backend" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bias-detector-container">
      <h2 className="title">Political Bias Detector</h2>

      <form onSubmit={handleSubmit} className="bias-form">
        <textarea
          className="bias-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter a news statement..."
          rows="4"
        />
        <button
          type="submit"
          className={`bias-button ${loading ? "animate-neon-glow" : ""}`}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Detect Bias"}
        </button>
      </form>

      {loading && <div className="spinner"></div>}

      {result && (
        <div className="result-box">
          <h3>
            Prediction: <span>{result.prediction}</span>
          </h3>
        </div>
      )}
    </div>
  );
}

export default BiasDetector;
