import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">
        <img src="/logo-pixel-gear.png" alt="Pixel Gear" className="brand-logo" />
        <h2>Pixel Gear</h2>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/registro">Registro</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;