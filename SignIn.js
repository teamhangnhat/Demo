import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // thêm useNavigate
import "./SignIn.css";
import IconUser from "../images/IconUser.png";
import IconPassword from "../images/Iconpassword.png";
import eyeOpen from "../images/eyeOpen.png";
import eyeClose from "../images/eyeClose.png";
import background from "../images/backgroundweb.jpg";

const SignIn = () => {
  const navigate = useNavigate(); // hook để điều hướng trang
  const [passwordShown, setPasswordShown] = useState(false);
  const togglePassword = () => setPasswordShown(!passwordShown);

  const handleLogin = () => {
    // ở đây bạn có thể thêm logic kiểm tra đăng nhập nếu muốn
    navigate("/home"); // chuyển đến trang HomePage
  };

  return (
    <div
      className="login-container"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="login-box">
        <h2>Welcome Back</h2>
        <p className="subtitle">Please log in to your account</p>

        <div className="input-group">
          <img src={IconUser} alt="user" className="icon" />
          <input type="text" placeholder="Username" />
        </div>

        <div className="input-group">
          <img src={IconPassword} alt="password" className="icon" />
          <input
            type={passwordShown ? "text" : "password"}
            placeholder="Password"
          />
          <img
            src={passwordShown ? eyeOpen : eyeClose}
            alt="toggle password"
            className="toggle-eye"
            onClick={togglePassword}
          />
        </div>

        <div className="options">
          <label>
            <input type="checkbox" />
            Remember me
          </label>
          <a href="#">Forgot password?</a>
        </div>

        <button className="login-button" onClick={handleLogin}>
          Login
        </button>

        <p className="signup-text">
          Not a member? <Link to="/signup">Sign up now!</Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
