import React from 'react'
import './headbar.css'

const Headbar = () => {
  return (
    <div className="admin-header">
        <div>
        <h1>Admin dashboard</h1>
    <div className="welcome-text">Welcome Admin</div>
    </div>
    <div>
      <button className="logout-btn">Logout</button>
    </div>
  </div>
  )
}

export default Headbar
