import { useAuth } from "../context/AuthContext";
import { Link, useLocation } from "react-router-dom";

const Back = ({ label = "Back" }) => <Link to="/">← {label}</Link>;

const Navbar = ({ back = false }) => {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();

  const isLoginOrSignup = pathname === "/login" || pathname === "/register";

  return (
    <nav
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "16px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          borderBottom: "1px solid grey",
        }}
      >
        <h2>AI Interview Prep</h2>
        <div>
          {user ? (
            <div style={{ display: "flex", gap: "12px" }}>
              <span>Hi, {user.name}</span>
              <Link to="/history">History</Link>
              <button onClick={logout}>Logout</button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "16px" }}>
              {isLoginOrSignup ? (
                <Back label="Home" />
              ) : (
                <>
                  <Link to="/login">Login</Link>
                  <Link to="/register">Register</Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      {back ? (
        <div
          style={{ display: "flex", justifyContent: "start", padding: "16px" }}
        >
          <Back />
        </div>
      ) : null}
    </nav>
  );
};

export default Navbar;
