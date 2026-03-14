import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    // clear fields and any stored values on mount
    setEmail("");
    setPassword("");
    // prevent browser autofill
    const form = document.querySelector("form");
    if (form) {
      form.reset();
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div
  style={{
    background: "#111",
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    padding: 0,
    margin: 0,
  }}
>
      {/* 🎓 COLLEGE HEADER */}
      <h1 style={{ marginBottom: "20px", fontSize: "36px", fontWeight: "bold" }}>
        Academic Integrity System
      </h1>

      <div
        style={{
          background: "#1e1e1e",
          padding: "30px",
          borderRadius: "12px",
          width: "400px",
          boxShadow: "0 0 20px rgba(0,0,0,0.4)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>UPES</h2>

        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            autoComplete="off"
            required
          />

          <label>Password</label>
          <div style={passwordContainerStyle}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={passwordInputStyle}
              autoComplete="off"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={eyeButtonStyle}
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "👁️" : "👁️‍🗨️"}
            </button>
          </div>

          <button
            type="submit"
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "12px",
              background: "#28a745",
              fontSize: "18px",
              fontWeight: "bold",
              borderRadius: "8px",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </form>
        <div style={{ marginTop: "15px", textAlign: "center" }}>
          <Link to="/forgot-password" style={{ color: "#61dafb" }}>
            Forgot password?
          </Link>
          <br />
          <Link to="/register" style={{ color: "#61dafb" }}>
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "8px 0 20px 0",
  borderRadius: "6px",
  border: "1px solid #555",
  background: "#111",
  color: "white",
  boxSizing: "border-box",
};

const passwordContainerStyle = {
  position: "relative",
  display: "flex",
  alignItems: "center",
  margin: "8px 0 20px 0",
};

const passwordInputStyle = {
  ...inputStyle,
  paddingRight: "40px",
  margin: "0",
  width: "100%",
};

const eyeButtonStyle = {
  position: "absolute",
  right: "10px",
  background: "none",
  border: "none",
  fontSize: "18px",
  cursor: "pointer",
  color: "white",
  padding: "5px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "30px",
  height: "30px",
  borderRadius: "4px",
  transition: "background 0.2s",
};

export default Login;