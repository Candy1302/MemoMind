import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

const Layout = ({ children }) => {
  return (
    <div className="d-flex">
      {/* Sidebar - Left Column */}
      <Sidebar />
      
      {/* Main Content Area - Right Column */}
      <div className="flex-grow-1 d-flex flex-column">
        <Header />
        <main className="main-content flex-grow-1 p-4">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
