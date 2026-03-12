import { Link } from "react-router-dom";

function Navbar() {

  const closeMenu = () => {
    const menu = document.getElementById("menu");
    if (menu.classList.contains("show")) {
      menu.classList.remove("show");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top custom-navbar">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand logo-text" to="/" onClick={closeMenu}>
          MyPortfolio
        </Link>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/" onClick={closeMenu}>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/about" onClick={closeMenu}>
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/projects" onClick={closeMenu}>
                Projects
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/experience" onClick={closeMenu}>
                Experience
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover contact-btn" to="/contact" onClick={closeMenu}>
                Contact
              </Link>
            </li>

          </ul>
        </div>

      </div>

<style>{`

.custom-navbar{
  backdrop-filter: blur(10px);
  background: rgba(0,0,0,0.7);
  border-bottom:1px solid rgba(255,255,255,0.1);
  padding:15px 0;
}

/* Logo */
.logo-text{
  font-weight:700;
  font-size:22px;
  background: linear-gradient(90deg,#0d6efd,#6610f2,#ff6b6b);
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
}

/* Links */
.nav-link{
  margin-left:20px;
  font-size:16px;
  color:white !important;
  position:relative;
}

/* Hover underline */
.nav-hover::after{
  content:"";
  position:absolute;
  width:0%;
  height:2px;
  bottom:-5px;
  left:0;
  background:linear-gradient(90deg,#0d6efd,#ff6b6b);
  transition:0.4s;
}

.nav-hover:hover::after{
  width:100%;
}

/* Contact button */
.contact-btn{
  border:1px solid #0d6efd;
  padding:6px 15px;
  border-radius:20px;
  transition:0.3s;
}

.contact-btn:hover{
  background:#0d6efd;
  box-shadow:0 0 10px #0d6efd;
}

/* Tablet + Mobile */

@media (max-width:991px){

.navbar-collapse{
  background:rgba(0,0,0,0.95);
  padding:20px;
  border-radius:10px;
  margin-top:10px;
}

.nav-link{
  margin:12px 0;
  text-align:center;
}

.contact-btn{
  display:inline-block;
  margin-top:10px;
}

}

/* Small mobile */

@media (max-width:576px){

.logo-text{
  font-size:18px;
}

.nav-link{
  font-size:15px;
}

}

`}</style>

    </nav>
  );
}

export default Navbar;