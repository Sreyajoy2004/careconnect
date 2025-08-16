import React from "react";
import { Link } from "react-router-dom";

function ProviderDashboard() {
  return (
    <div className="page">
      <h2>Provider Dashboard</h2>
      <ul>
        <li><Link to="/provider/profile">My Profile</Link></li>
        <li><Link to="/provider/bookings">Manage Bookings</Link></li>
        <li><Link to="/provider/services">My Services</Link></li>
        <li><Link to="/provider/reviews">My Reviews</Link></li>
      </ul>
    </div>
  );
}

export default ProviderDashboard;
