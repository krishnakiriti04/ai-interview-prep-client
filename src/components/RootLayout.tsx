import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
// import Header from "./Header";

function RootLayout() {
  const { logout, user, login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login");
  };
  return (
    <>
      <div>
        <h1>AI Interview Prep</h1>
        {user ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <button onClick={handleLogin}>Login</button>
        )}
      </div>
      <Outlet />
    </>
  );
}

export default RootLayout;
