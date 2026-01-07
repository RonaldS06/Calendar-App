import "../../styles/navbar.css";

export const Navbar = () => {
  return (
    <nav className="glass-navbar">
      <div className="nav-brand">
        <div className="icon-wrapper">
          <i className="fas fa-calendar-alt"></i>
        </div>
        <span className="brand-name">Ronald</span>
      </div>

      <button className="nav-btn-logout">
        <span>Salir</span>
        <i className="fas fa-sign-out-alt"></i>
      </button>
    </nav>
  );
};
