import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="auth-split">
      <div className="auth-left">
        <h1>Welcome Back 👋</h1>
        <p>
          Login to continue learning, sharing skills,
          and connecting with the community.
        </p>
      </div>

      <div className="auth-right">
        <div className="auth-form">
          <h2>Login</h2>
          <p className="auth-subtitle">Enter your credentials to continue</p>

          <input type="email" placeholder="Email address" />

          {/* Password field with toggle */}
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

          <button className="btn-primary auth-btn">Login</button>

          <p className="login-footer">
            Don’t have an account? <span><Link to="/register">SignUp</Link></span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
