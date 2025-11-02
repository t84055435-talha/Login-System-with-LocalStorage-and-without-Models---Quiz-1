import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Don't show layout on auth pages if not logged in
  if (!token && (location.pathname === '/login' || location.pathname === '/register')) {
    return <Outlet />;
  }

  // Redirect to login if trying to access protected routes without token
  if (!token && location.pathname !== '/login' && location.pathname !== '/register') {
    navigate('/login');
    return null;
  }

  return (
    <div>
      <nav style={navStyle}>
        <div style={logoStyle}>
          <Link to="/home" style={linkStyle}>
            Political Bais Detection
          </Link>
        </div>
        
        <div style={navLinksStyle}>
          {token ? (
            // Show when user is logged in
            <>
              <Link to="/home" style={linkStyle}>Home</Link>
              <Link to="/about" style={linkStyle}>About</Link>
              <Link to="/contact" style={linkStyle}>Contact</Link>
              
              <span style={welcomeStyle}>Welcome, {user?.name || 'User'}</span>
              <button onClick={handleLogout} style={logoutButtonStyle}>
                Logout
              </button>
            </>
          ) : (
            // Show when user is not logged in
            <>
              <Link to="/login" style={linkStyle}>Login</Link>
              <Link to="/register" style={registerLinkStyle}>Register</Link>
            </>
          )}
        </div>
      </nav>
      
      <main style={{ minHeight: '80vh' }}>
        <Outlet />
      </main>
    </div>
  );
};

// ... (keep your existing styles)



// Styles
const navStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 2rem',
  backgroundColor: '#333',
  color: 'white'
};

const logoStyle = {
  fontSize: '1.5rem',
  fontWeight: 'bold'
};

const navLinksStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem'
};

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  padding: '0.5rem 1rem',
  borderRadius: '4px',
  transition: 'background-color 0.3s'
};

const loginLinkStyle = {
  ...linkStyle,
  backgroundColor: '#667eea'
};

const logoutButtonStyle = {
  background: '#e74c3c',
  color: 'white',
  border: 'none',
  padding: '0.5rem 1rem',
  borderRadius: '4px',
  cursor: 'pointer'
};

const welcomeStyle = {
  color: '#ccc',
  marginRight: '0.5rem'
};

export default Layout;