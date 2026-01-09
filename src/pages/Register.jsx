import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
const Register = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="auth-split">
      <div className="auth-left">
        <h1>Create Account 🚀</h1>
        <p>
          Join the community to share skills,
          learn from others, and grow together.
        </p>
      </div>

      <div className="auth-right">
        <div className="auth-form">
          <h2>Sign Up</h2>
          <p className="auth-subtitle">Fill in your details to get started</p>

          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />

          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button className="btn-primary auth-btn">Create Account</button>
          <p className="login-footer">
            Already have an account? <span><Link to="/login">Login</Link></span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Register;
