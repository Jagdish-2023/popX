import { Link } from "react-router-dom";
import "../index.css";

const Landing = () => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="text-center col-11 col-md-6 col-lg-4">
        <h4 className="fw-bold mb-2">Welcome to PopX</h4>
        <p className="text-muted mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <div className="d-grid gap-3">
          <Link to="/signup" className="btn btn-primary">
            Create Account
          </Link>
          <Link to="/login" className="btn btn-outline-secondary">
            Already Registered? Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Landing;
