
import { Film } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="brand">
        <span className="brand-icon">
          <Film size={23} />
        </span>
        Cine<span>Verse</span>
      </a>

      <div className="nav-label">
        Discover Movies
      </div>
    </nav>
  );
}

export default Navbar;
