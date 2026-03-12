import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="header-logo">TaskFlow</h1>
        <nav className="header-nav">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
