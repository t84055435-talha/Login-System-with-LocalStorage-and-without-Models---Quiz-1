import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MatrixBackground from "../components/MatrixBackground";
import BiasDetector from "../components/BiasDetector";

function Home() {
  const navigate = useNavigate();

  // Check authentication on component mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
  }, [navigate]);

  // Optional: Show loading while checking authentication
  const token = localStorage.getItem('token');
  if (!token) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: '#000',
        color: '#fff'
      }}>
        <div className="spinner">Loading...</div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <MatrixBackground />
      <BiasDetector />
    </div>
  );
}

export default Home;