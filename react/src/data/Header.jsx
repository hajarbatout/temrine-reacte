export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a className="brand" href="#">
          <span className="brand-mark">N</span>
          <span>
            <strong>NAJM</strong>
            <small>Sprint Hub</small>
          </span>
        </a>

        <nav className="nav">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="btn btn-dark" href="#contact">Rejoindre</a>
      </div>
    </header>
  );
}