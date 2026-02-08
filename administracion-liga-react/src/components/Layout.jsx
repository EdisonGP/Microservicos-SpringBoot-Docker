import { Link, Outlet } from 'react-router-dom';
import './Layout.css';

const Layout = () => {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">⚽ Liga Barrial</div>
        <nav>
          <ul>
            <li><Link to="/">🏠 Dashboard</Link></li>
            <li><Link to="/teams">🛡️ Equipos</Link></li>
            <li><Link to="/referees">👤 Árbitros</Link></li>
            <li><Link to="/fixtures">📅 Partidos</Link></li>
            <li><Link to="/finances">💰 Finanzas</Link></li>
          </ul>
        </nav>
      </aside>
      <main className="content">
        <header className="topbar">
          <h1>Panel de Administración</h1>
        </header>
        <div className="page-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
