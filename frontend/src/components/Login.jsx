import React from "react";
import "./Login.css";

const Login = () => {
  return (
    <div className="login-container">
      
      <form className="login-form">
      <h3 className="login-title">Login to your account</h3>
        <div className="login-input-container">
          <label>email</label>
          <input className="login-input" type="text" placeholder="username" />
        </div>
        <div className="login-input-container">
          <label>password</label>
          <input
            className="login-input" type="password" placeholder="password" />
        </div>
        <div className="login-role">
          <label>role</label>
          <select className="login-input">
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
          </select>
        </div>
        <button className="login-button">Login</button>
      </form>
    </div>
  );
};

export default Login;
