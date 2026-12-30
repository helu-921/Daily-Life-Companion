import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import Expenses from "./pages/Expenses";
import Journal from "./pages/Journal";
import Calendar from "./pages/Calendar";
import Reminders from "./pages/Reminders";
import Motivation from "./pages/Motivation";
import LifeHacks from "./pages/LifeHacks";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const pages = {
    Dashboard: <Dashboard />,
    Habits: <Habits />,
    Expenses: <Expenses />,
    Journal: <Journal />,
    Calendar: <Calendar />,
    Reminders: <Reminders />,
    Motivation: <Motivation />,
    "Life Hacks": <LifeHacks />,
  };

  return (
    <div className="app">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="main-content">
        <Header title={activePage} />
        <section className="page-content">{pages[activePage]}</section>
      </main>
    </div>
  );
}

export default App;
