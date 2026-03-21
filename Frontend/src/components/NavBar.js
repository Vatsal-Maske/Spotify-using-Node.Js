import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NavBar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="nav">
      <div>
        <Link to="/" style={{ color: '#1db954', textDecoration: 'none', fontSize: '24px', fontWeight: 'bold' }}>
          Spotify Clone
        </Link>
      </div>
      <div>
        {user ? (
          <>
            <span>Welcome, {user.username} ({user.role})</span>
            {user.role === 'artist' && (
              <>
                <Link to="/upload">
                  <button style={{ marginLeft: '10px' }}>Upload Music</button>
                </Link>
                <Link to="/create-album">
                  <button style={{ marginLeft: '10px' }}>Create Album</button>
                </Link>
              </>
            )}
            <button onClick={handleLogout} style={{ marginLeft: '10px' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">
              <button>Login</button>
            </Link>
            <Link to="/register">
              <button style={{ marginLeft: '10px' }}>Register</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default NavBar;