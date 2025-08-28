import { useNavigate } from "react-router-dom";
import "../index.css";

const Signup = () => {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="col-11 col-md-6 col-lg-4">
        <h4 className="fw-bold">Create your PopX account</h4>
        <form onSubmit={handleSignup} className="mt-3">
          <div className="mb-3">
            <label className="form-label" htmlFor="fullName">
              Full Name <span className="required">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              className="form-control"
              placeholder="Full Name"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="phone">
              Phone Number <span className="required">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              maxLength="10"
              className="form-control"
              pattern="[0-9]{10}"
              placeholder="Phone Number"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="email">
              Email Address <span className="required">*</span>
            </label>
            <input
              id="email"
              type="email"
              className="form-control"
              placeholder="Email Address"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="password">
              Password <span className="required">*</span>
            </label>
            <input
              id="password"
              type="password"
              className="form-control"
              placeholder="Password"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="company">
              Company Name
            </label>
            <input
              id="company"
              type="text"
              className="form-control"
              placeholder="Company Name"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">
              Are you an Agency? <span className="required">*</span>
            </label>
            <div>
              <div className="form-check form-check-inline">
                <input
                  id="check-input-yes"
                  className="form-check-input"
                  type="radio"
                  name="agency"
                  value="yes"
                  required
                />
                <label className="form-check-label" htmlFor="check-input-yes">
                  Yes
                </label>
              </div>
              <div className="form-check form-check-inline">
                <input
                  id="check-input-no"
                  className="form-check-input"
                  type="radio"
                  name="agency"
                  value="no"
                  required
                />
                <label className="form-check-label" htmlFor="check-input-no">
                  No
                </label>
              </div>
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
