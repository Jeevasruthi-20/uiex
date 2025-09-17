import { NavLink, Outlet } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Kongu Cafe Management</h1>
        <nav className="navbar">
          <NavLink to="/exp1">Exp1</NavLink>
          <NavLink to="/exp2">Exp2</NavLink>
          <NavLink to="/exp3">Exp3</NavLink>
          <NavLink to="/exp4">Exp4</NavLink>
          <NavLink to="/exp5">Exp5</NavLink>
          <NavLink to="/exp6">Exp6</NavLink>
          <NavLink to="/exp7">Exp7</NavLink>
          <NavLink to="/exp8">Exp8</NavLink>
          <NavLink to="/exp9">Exp9</NavLink>
          <NavLink to="/exp10">Exp10</NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">© {new Date().getFullYear()} Kongu Cafe</footer>
    </div>
  );
}

export default App;
