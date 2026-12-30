const menuItems = [
  "Dashboard",
  "Habits",
  "Expenses",
  "Journal",
  "Calendar",
  "Reminders",
  "Motivation",
  "Life Hacks",
];

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <h2 className="logo">LifeFlow.</h2>
      <p className="sidebar-subtitle">Your daily companion</p>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item}
            className={`nav-item ${activePage === item ? "active" : ""}`}
            onClick={() => onNavigate(item)}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
