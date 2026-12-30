function Dashboard() {
  return (
    <div>
      <div className="welcome-card">
        <h2>Welcome to your LifeFlow! 🌱</h2>
        <p>Organize your day, build better habits, and make progress.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <span>🎯</span>
          <h3>Habits</h3>
          <p>Build consistent daily routines.</p>
        </div>

        <div className="dashboard-card">
          <span>💰</span>
          <h3>Expenses</h3>
          <p>Keep track of your spending.</p>
        </div>

        <div className="dashboard-card">
          <span>📖</span>
          <h3>Journal</h3>
          <p>Write down your thoughts.</p>
        </div>

        <div className="dashboard-card">
          <span>📅</span>
          <h3>Calendar</h3>
          <p>Plan your daily activities.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
