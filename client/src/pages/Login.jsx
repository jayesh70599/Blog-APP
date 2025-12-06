import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { showToast } from "../components/Toast";

const Login = () => {
  const [form, setForm] = useState({ emailOrUsername: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSubmitting(true);
    try {
      const { data } = await api.post("/auth/login", form);
      const { user, token } = data.details;
      login(user, token);
      showToast("Logged in");
      navigate("/");
    } catch (err) {
      const res = err.response?.data;
      if (res?.details && typeof res.details === "object") {
        setErrors(res.details);
      }
      showToast(res?.message || "Login failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page auth-page">
      <h1>Login</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          Email or Username
          <input
            name="emailOrUsername"
            value={form.emailOrUsername}
            onChange={handleChange}
          />
          {errors.emailOrUsername && (
            <span className="error">{errors.emailOrUsername}</span>
          )}
        </label>
        <label>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
          {errors.password && <span className="error">{errors.password}</span>}
        </label>
        <button type="submit" disabled={submitting}>
          {submitting ? "Logging in..." : "Login"}
        </button>
      </form>
      <p>
        New here? <Link to="/register">Register</Link>
      </p>
    </div>
  );
};

export default Login;
