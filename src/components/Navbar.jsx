import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">AgriCare</h2>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/crops">Crops</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <Link to="/login">
        <button className="btn">Login</button>
      </Link>
    </nav>
  );
}

export default Navbar;