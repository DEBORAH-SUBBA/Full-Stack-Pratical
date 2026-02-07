import logo from "../assets/logo.png";

function Header() {
  return (
    <header className="header">
      <img src={logo} alt="Live Greet App" className="header-image" />
    </header>
  );
}

export default Header;