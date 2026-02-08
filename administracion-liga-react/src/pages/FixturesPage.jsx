import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMatches, generateFixture } from "../api/coreService";

const FixturesPage = () => {
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadMatches();
    }, []);

    const loadMatches = async () => {
        try {
            const data = await getMatches();
            setMatches(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleGenerate = async () => {
        setLoading(true);
        try {
            await generateFixture();
            loadMatches();
            alert("Fixture generado correctamente");
        } catch (error) {
            console.error("Error generating fixture:", error);
            alert("Error generando fixture: " + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Calendario de Partidos</h1>
                <button 
                    onClick={handleGenerate} 
                    disabled={loading}
                    style={{
                        backgroundColor: '#10b981',
                        color: 'white',
                        padding: '10px 20px',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        fontWeight: 'bold',
                        opacity: loading ? 0.6 : 1
                    }}
                >
                    {loading ? "Generando..." : "Generar Fixture"}
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
                {matches.map(match => (
                    <div 
                        key={match.id} 
                        style={{ 
                            backgroundColor: 'white', 
                            borderRadius: '8px', 
                            boxShadow: '0 1px 3px rgba(0,0,0,0.1)', 
                            padding: '20px',
                            borderLeft: '4px solid #10b981' 
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '0.875rem', color: '#64748b' }}>
                            <span style={{ fontWeight: 'bold' }}>Partido #{match.id}</span>
                            <span style={{ background: '#e0f2fe', padding: '2px 8px', borderRadius: '4px', color: '#0369a1' }}>
                                {match.status || 'SCHEDULED'}
                            </span>
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '20px 0', fontSize: '1.1rem' }}>
                            <div style={{ fontWeight: 'bold', flex: 1, textAlign: 'left' }}>
                                {match.homeTeam?.name || `Equipo ${match.homeTeam?.id}`}
                            </div>
                            <div style={{ color: '#94a3b8', fontWeight: 'bold', padding: '0 15px' }}>VS</div>
                            <div style={{ fontWeight: 'bold', flex: 1, textAlign: 'right' }}>
                                {match.awayTeam?.name || `Equipo ${match.awayTeam?.id}`}
                            </div>
                        </div>

                        {match.referee && (
                            <div style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '15px', textAlign: 'center' }}>
                                👤 Árbitro: <strong>{match.referee.name}</strong>
                            </div>
                        )}

                        <div style={{ marginTop: '15px' }}>
                            <Link 
                                to={`/matches/${match.id}`}
                                style={{
                                    backgroundColor: '#3b82f6',
                                    color: 'white',
                                    padding: '10px',
                                    borderRadius: '4px',
                                    textDecoration: 'none',
                                    display: 'block',
                                    textAlign: 'center',
                                    fontWeight: 'bold'
                                }}
                            >
                                Gestionar Partido
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {matches.length === 0 && (
                <div style={{ 
                    backgroundColor: 'white', 
                    borderRadius: '8px', 
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)', 
                    padding: '40px',
                    textAlign: 'center', 
                    color: '#64748b' 
                }}>
                    No hay partidos generados. Presiona "Generar Fixture" para comenzar el torneo.
                </div>
            )}
        </div>
    );
};

export default FixturesPage;
