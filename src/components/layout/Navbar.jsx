import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

export default function Navbar() {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/contact">Contact</Link>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </nav>
  );
}