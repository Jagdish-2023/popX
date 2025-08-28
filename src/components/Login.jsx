import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="col-11 col-md-6 col-lg-4">
        <h4 className="fw-bold">Signin to your PopX account</h4>
        <p className="text-muted">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className="form-control"
              placeholder="Enter email address"
              required
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="form-control"
              placeholder="Enter password"
              required
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
          </div>
          <button
            type="submit"
            className={`${
              email && password ? "btn btn-primary" : "btn btn-secondary"
            } w-100`}
          >
            Login
          </button>
        </form>
        <div className="mt-3">
          <Link to="/signup">Don’t have an account? Create one</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
