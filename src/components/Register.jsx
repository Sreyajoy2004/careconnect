import React from "react";

function Register() {
  return (
    <div className="page">
      <h2>Register</h2>
      <form className="form">
        <input type="text" placeholder="Name" />
        <input type="text" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <select>
          <option value="seeker">Care Seeker</option>
          <option value="provider">Care Provider</option>
        </select>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
