import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { AuthContext } from "../../context/AuthContext";

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>

      <Link to="/posts">Posts</Link>

      <Link to="/contact">Contact</Link>

      {!user ? (
        <Link to="/login">Login</Link>
      ) : (
        <Link to="/" onClick={logout}>Logout</Link>
      )}

      <button onClick={toggleTheme} className="theme-toggle-btn">
        {theme === "light" ? "Toggle Theme" : "Toggle Theme"}
      </button>
    </nav>
  );
}