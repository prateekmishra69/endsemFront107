const ThemeContext = React.createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = React.useState("light");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  const value = { theme, toggleTheme };
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

function useTheme() {
  return React.useContext(ThemeContext);
}

function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="portal-header">
      <div className="brand">KL Student Portal</div>
      <button className="toggle-btn" onClick={toggleTheme}>
        {theme === "light" ? "🌙 Dark mode" : "☀️ Light mode"}
      </button>
    </header>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <div><strong>Menu</strong></div>
      <ul>
        <li>Dashboard</li>
        <li>Attendance</li>
        <li>Grades</li>
        <li>Time Table</li>
      </ul>
    </aside>
  );
}

function DashboardCard({ title, value, note }) {
  return (
    <div className="card">
      <div className="card-title">{title}</div>
      <div>{value}</div>
      {note && <div style={{ fontSize: "0.75rem", opacity: 0.8 }}>{note}</div>}
    </div>
  );
}

function MainContent() {
  return (
    <main className="main-layout">
      <Sidebar />
      <section className="content">
        <DashboardCard title="Today’s Classes" value="3" note="Next at 2:00 PM" />
        <DashboardCard title="Attendance" value="89%" note="Keep it above 75%" />
        <DashboardCard title="CGPA" value="8.6" note="Good progress!" />
      </section>
    </main>
  );
}

function App() {
  const { theme } = useTheme();
  return (
    <div className={`app ${theme}`}>
      <Header />
      <MainContent />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <ThemeProvider>
    <App />
  </ThemeProvider>
);
