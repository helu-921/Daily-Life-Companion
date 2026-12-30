function Header({ title }) {
  return (
    <header className="header">
      <div>
        <p className="welcome">YOUR PERSONAL SPACE</p>
        <h1>{title}</h1>
      </div>
      <div className="profile">My Life ✨</div>
    </header>
  );
}

export default Header;
