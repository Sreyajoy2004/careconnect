import React from "react";
import { Routes, Route, Link } from "react-router-dom";

// Common Pages
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";

// Seeker Pages
import SeekerDashboard from "./components/seeker/SeekerDashboard";
import SeekerProfile from "./components/seeker/SeekerProfile";
import SearchCaregiver from "./components/seeker/SearchCaregiver";
import MyBookings from "./components/seeker/MyBookings";
import SeekerReviews from "./components/seeker/SeekerReviews";

// Provider Pages
import ProviderDashboard from "./components/provider/ProviderDashboard";
import ProviderProfile from "./components/provider/ProviderProfile";
import ManageBookings from "./components/provider/ManageBookings";
import MyServices from "./components/provider/MyServices";
import ProviderReviews from "./components/provider/ProviderReviews";

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/seeker/dashboard">Seeker Dashboard</Link>
        <Link to="/provider/dashboard">Provider Dashboard</Link>
      </nav>

      {/* Routes */}
      <Routes>
        {/* Common */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Seeker */}
        <Route path="/seeker/dashboard" element={<SeekerDashboard />} />
        <Route path="/seeker/profile" element={<SeekerProfile />} />
        <Route path="/seeker/search" element={<SearchCaregiver />} />
        <Route path="/seeker/bookings" element={<MyBookings />} />
        <Route path="/seeker/reviews" element={<SeekerReviews />} />

        {/* Provider */}
        <Route path="/provider/dashboard" element={<ProviderDashboard />} />
        <Route path="/provider/profile" element={<ProviderProfile />} />
        <Route path="/provider/bookings" element={<ManageBookings />} />
        <Route path="/provider/services" element={<MyServices />} />
        <Route path="/provider/reviews" element={<ProviderReviews />} />
      </Routes>
    </div>
  );
}

export default App;
