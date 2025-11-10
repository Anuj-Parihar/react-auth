import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const updateUserFromStorage = () => {
      const userStr = localStorage.getItem("user");
      setUser(userStr ? JSON.parse(userStr) : null);
    };

    // Initial load
    updateUserFromStorage();

    // Listen for storage changes
    window.addEventListener("storage", updateUserFromStorage);
    window.addEventListener("userLoggedOut", updateUserFromStorage);
    window.addEventListener("userLoggedIn", updateUserFromStorage);

    return () => {
      window.removeEventListener("storage", updateUserFromStorage);
      window.removeEventListener("userLoggedOut", updateUserFromStorage);
      window.removeEventListener("userLoggedIn", updateUserFromStorage);
    };
  }, [isLoggedIn]);

  const handleLogout = () => {
    // End session but keep stored account data so user can login again later
    localStorage.removeItem("isAuthenticated");
    setIsLoggedIn(false);

    // Dispatch custom event for immediate update
    window.dispatchEvent(new Event("userLoggedOut"));

    // Navigate to login
    navigate("/", { replace: true });
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          MyReactApp
        </Link>
        <div>
          {user && isLoggedIn ? (
            <>
              <span className="text-white me-3">Hi, {user.name}</span>
              <button
                className="btn btn-outline-light btn-sm"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-light btn-sm me-2" to="/">
                Login
              </Link>
              <Link className="btn btn-success btn-sm" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
