import React from "react";
import { Link } from "react-router-dom";

function SeekerDashboard() {
  return (
    <div className="page">
      <h2>Seeker Dashboard</h2>
      <ul>
        <li><Link to="/seeker/profile">My Profile</Link></li>
        <li><Link to="/seeker/search">Search Caregiver</Link></li>
        <li><Link to="/seeker/bookings">My Bookings</Link></li>
        <li><Link to="/seeker/reviews">My Reviews</Link></li>
      </ul>
    </div>
  );
}

export default SeekerDashboard;
