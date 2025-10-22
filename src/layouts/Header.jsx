import React from 'react';
import { userData } from '../../data/dummyData';
import { getInitials } from '../utils/helpers';

/**
 * Header Component - Top user information bar
 * Maps to the top-right user info section in all design screens
 */
const Header = () => {
  const handleLogout = () => {
    // TODO: Implement logout functionality
    console.log('Logout clicked');
    // In real app: call logout API and redirect to login
  };

  return (
    <div className="header d-flex justify-content-end align-items-center">
      <div className="user-info">
        {/* User Name */}
        <div className="d-flex flex-column align-items-end">
          <span className="fw-bold text-dark">{userData.name}</span>
          <button 
            className="btn btn-link p-0 text-danger text-decoration-none"
            onClick={handleLogout}
            style={{ fontSize: '0.9rem' }}
          >
            <i className="fas fa-arrow-right me-1"></i>
            log out
          </button>
        </div>
        
        {/* User Avatar */}
        <div 
          className="user-avatar"
          title={userData.name}
        >
          {userData.avatar ? (
            <img 
              src={userData.avatar} 
              alt={userData.name}
              className="rounded-circle"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <span className="fw-bold text-muted">
              {getInitials(userData.name)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
