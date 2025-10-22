import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

/**
 * MainLayout Component - Main dashboard layout wrapper
 * Provides the overall structure with sidebar and header for all pages
 * Maps to the overall layout structure in all design screens
 */
const MainLayout = () => {
  return (
    <div className="container-fluid p-0">
      <div className="row g-0">
        {/* Sidebar - Left column */}
        <div className="col-md-3 col-lg-2">
          <Sidebar />
        </div>
        
        {/* Main Content Area - Right column */}
        <div className="col-md-9 col-lg-10">
          <div className="d-flex flex-column h-100">
            {/* Header */}
            <Header />
            
            {/* Main Content */}
            <main className="main-content flex-grow-1">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
