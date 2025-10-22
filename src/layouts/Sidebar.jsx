import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navigationItems } from '../../data/dummyData';

/**
 * Sidebar Component - Left navigation panel
 * Maps to the purple sidebar in all design screens
 */
const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="sidebar col-md-3 col-lg-2">
      {/* Logo and Brand Section */}
      <div className="sidebar-brand">
        <div className="d-flex align-items-center justify-content-center mb-3">
          {/* MemoMind Logo - Purple head with yellow lightbulb */}
          <div className="logo-container d-flex align-items-center">
            <div 
              className="logo-head me-2"
              style={{
                width: '40px',
                height: '40px',
                backgroundColor: '#957DAD',
                borderRadius: '50%',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {/* Yellow lightbulb inside head */}
              <div
                style={{
                  width: '20px',
                  height: '20px',
                  backgroundColor: '#FFD93D',
                  borderRadius: '50%',
                  position: 'relative'
                }}
              >
                {/* Light rays */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-5px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '2px',
                    height: '10px',
                    backgroundColor: '#FFD93D'
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '-3px',
                    left: '30%',
                    width: '2px',
                    height: '8px',
                    backgroundColor: '#FFD93D',
                    transform: 'rotate(-20deg)'
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '-3px',
                    right: '30%',
                    width: '2px',
                    height: '8px',
                    backgroundColor: '#FFD93D',
                    transform: 'rotate(20deg)'
                  }}
                />
              </div>
            </div>
            {/* Three horizontal lines */}
            <div className="d-flex flex-column">
              <div 
                style={{
                  width: '15px',
                  height: '2px',
                  backgroundColor: 'white',
                  marginBottom: '2px'
                }}
              />
              <div 
                style={{
                  width: '15px',
                  height: '2px',
                  backgroundColor: 'white',
                  marginBottom: '2px'
                }}
              />
              <div 
                style={{
                  width: '15px',
                  height: '2px',
                  backgroundColor: 'white'
                }}
              />
            </div>
          </div>
        </div>
        <h4 className="text-center">MemoMind</h4>
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        <ul className="nav flex-column">
          {navigationItems.map((item) => (
            <li key={item.id} className="nav-item">
              <Link
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                <i className={`fas fa-${item.icon} me-2`}></i>
                {item.label}
              </Link>
              
              {/* Render sub-items if they exist */}
              {item.children && (
                <ul className="nav flex-column ms-3">
                  {item.children.map((child) => (
                    <li key={child.id} className="nav-item">
                      <Link
                        to={child.path}
                        className={`nav-link ${location.pathname === child.path ? 'active' : ''}`}
                      >
                        <i className={`fas fa-${child.icon} me-2`}></i>
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
