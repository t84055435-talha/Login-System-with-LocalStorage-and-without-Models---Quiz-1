import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';

// Protected Route Component - Redirects to REGISTER page
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    return <Navigate to="/register" replace />;
  }
  
  return children;
};

// Public Route Component - Redirect to home if already logged in
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    return <Navigate to="/home" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes with layout */}
        <Route path="/" element={<Layout />}>
          {/* Redirect root to REGISTER page */}
          <Route index element={<Navigate to="/register" replace />} />
          
          {/* Protected routes - require login, redirect to REGISTER if not */}
          <Route path="home" element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } />
          <Route path="about" element={
            <ProtectedRoute>
              <About />
            </ProtectedRoute>
          } />
          <Route path="contact" element={
            <ProtectedRoute>
              <Contact />
            </ProtectedRoute>
          } />
          
          
          {/* Public routes - only accessible when logged out */}
          <Route path="login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          <Route path="register" element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } />
        </Route>

        {/* Fallback route - redirect to REGISTER */}
        <Route path="*" element={<Navigate to="/register" replace />} />
      </Routes>
    </Router>
  );
}

export default App;