// components/BiasTrendsChart.jsx
import React, { useEffect, useState } from "react";

function BiasTrendsChart() {
  const [trends, setTrends] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/trends")
      .then((res) => res.json())
      .then((data) => setTrends(data))
      .catch((err) => console.error("Error loading trends:", err));
  }, []);

  return (
    <div className="trends-container">
      <h2 className="title">Bias Trends</h2>
      <ul>
        {trends.map((item, idx) => (
          <li key={idx}>
            {item.label}: {item.count}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BiasTrendsChart;
