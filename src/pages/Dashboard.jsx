import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const userStr = localStorage.getItem("user");
  const userData = userStr ? JSON.parse(userStr) : null;

  const [user, setUser] = useState(userData);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState(userData);
  const [showEditPassword, setShowEditPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!userData) {
      navigate("/", { replace: true });
    }
  }, [userData, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSave = () => {
    setError("");
    setSuccess("");

    // Validation
    if (!form.name || !form.email || !form.password) {
      setError("All fields are required!");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters long!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email address!");
      return;
    }

    try {
      localStorage.setItem("user", JSON.stringify(form));
      setUser(form);
      setEditMode(false);
      setSuccess("Profile updated successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("An error occurred while saving. Please try again.");
      console.error(err);
    }
  };

  const handleCancel = () => {
    setForm(user);
    setEditMode(false);
    setError("");
  };

  if (!user) {
    return (
      <div className="col-md-6 mx-auto">
        <div className="card shadow-lg p-4 rounded-4">
          <h3 className="text-center mb-4 fw-bold">Loading...</h3>
          <p className="text-center text-muted">Please wait...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="col-md-6 mx-auto">
      <div className="card shadow-lg p-4 rounded-4">
        <h3 className="text-center mb-4 fw-bold">My Account</h3>

        {error && (
          <div
            className="alert alert-danger alert-dismissible fade show"
            role="alert"
          >
            {error}
            <button
              type="button"
              className="btn-close"
              onClick={() => setError("")}
            ></button>
          </div>
        )}

        {success && (
          <div
            className="alert alert-success alert-dismissible fade show"
            role="alert"
          >
            {success}
            <button
              type="button"
              className="btn-close"
              onClick={() => setSuccess("")}
            ></button>
          </div>
        )}

        {!editMode ? (
          <>
            <div className="mb-3">
              <p className="mb-2">
                <b>Name:</b> {user.name}
              </p>
              <p className="mb-2">
                <b>Email:</b> {user.email}
              </p>
            </div>
            <button
              className="btn btn-warning w-100"
              onClick={() => setEditMode(true)}
            >
              Edit Profile
            </button>
          </>
        ) : (
          <>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <input
                id="name"
                className="form-control"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input
                id="email"
                className="form-control"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <div className="input-group">
                <input
                  id="password"
                  className="form-control"
                  name="password"
                  type={showEditPassword ? "text" : "password"}
                  placeholder="At least 6 characters"
                  value={form.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowEditPassword((s) => !s)}
                  aria-label={
                    showEditPassword ? "Hide password" : "Show password"
                  }
                >
                  {showEditPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button className="btn btn-success w-100" onClick={handleSave}>
                Save
              </button>
              <button
                className="btn btn-secondary w-100"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
