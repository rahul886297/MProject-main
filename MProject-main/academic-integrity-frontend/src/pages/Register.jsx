import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    // simple client‑side validation to avoid needless network requests
    if (!name.trim() || !email.trim() || !password) {
      setErrorMsg("All fields are required.");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    try {
      const res = await api.post("/auth/register", { name, email, password });
      login(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      // network errors result in undefined response
      if (!err.response) {
        setErrorMsg("Registration failed – could not reach server.");
      } else {
        setErrorMsg(err.response.data?.message || "Registration failed.");
      }
      console.error("Register error", err);
    }
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>Academic Integrity System</h1>
      <div style={formContainer}>
        <h2 style={{ textAlign: "center" }}>Register</h2>
        <form onSubmit={handleSubmit} noValidate>
          {errorMsg && (
            <div style={{ color: "#ff6b6b", marginBottom: "12px" }}>
              {errorMsg}
            </div>
          )}

          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            minLength={6}
            required
          />

          <button type="submit" style={buttonStyle}>
            Register
          </button>
        </form>
        <div style={{ marginTop: "15px", textAlign: "center" }}>
          <a href="/" style={{ color: "#61dafb" }}>
            Already have an account? Login
          </a>
        </div>
      </div>
    </div>
  );
};

const containerStyle = {
  background: "#111",
  height: "100vh",
  width: "100vw",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  padding: 0,
  margin: 0,
};

const headerStyle = { marginBottom: "20px", fontSize: "36px", fontWeight: "bold" };

const formContainer = {
  background: "#1e1e1e",
  padding: "30px",
  borderRadius: "12px",
  width: "400px",
  boxShadow: "0 0 20px rgba(0,0,0,0.4)",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "8px 0 20px 0",
  borderRadius: "6px",
  border: "1px solid #555",
  background: "#111",
  color: "white",
};

const buttonStyle = {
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
};

export default Register;
