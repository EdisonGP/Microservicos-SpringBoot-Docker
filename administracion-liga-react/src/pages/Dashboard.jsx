import { Link } from "react-router-dom";

const Dashboard = () => {
    return (
        <div className="dashboard">
            <div className="card">
                <h2>⚽ Bienvenido al Panel de Administración</h2>
                <p>Selecciona una opción del menú para comenzar a gestionar el torneo.</p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                <Link to="/teams" style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ textAlign: 'center', cursor: 'pointer', borderTop: '4px solid #3b82f6' }}>
                        <h3>Equipos</h3>
                        <p>Gestionar equipos y jugadores</p>
                    </div>
                </Link>
                
                <Link to="/fixtures" style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ textAlign: 'center', cursor: 'pointer', borderTop: '4px solid #10b981' }}>
                        <h3>Partidos</h3>
                        <p>Ver calendario y registrar resultados</p>
                    </div>
                </Link>
                
                <Link to="/fines" style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ textAlign: 'center', cursor: 'pointer', borderTop: '4px solid #f43f5e' }}>
                        <h3>Finanzas</h3>
                        <p>Ver multas generadas</p>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default Dashboard;
