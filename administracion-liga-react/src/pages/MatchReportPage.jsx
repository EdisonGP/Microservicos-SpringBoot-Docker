import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getMatchResult, registerMatchResult, updateMatchResult, registerEvent, getMatchEvents, deleteEvent } from "../api/matchService";
import { getMatches, getPlayersByTeam } from "../api/coreService";

const MatchReportPage = () => {
    const { matchId } = useParams(); // Obtiene el id del partido de la URL
    const [match, setMatch] = useState(null); // Estado para almacenar la información del partido
    const [result, setResult] = useState({ homeGoals: "", awayGoals: "" }); // Estado para almacenar el resultado del partido
    const [events, setEvents] = useState([]); // Estado para almacenar los eventos del partido
    const [newEvent, setNewEvent] = useState({ playerId: "", minute: "", eventType: "GOAL" }); // Estado para almacenar el nuevo evento
    const [homePlayers, setHomePlayers] = useState([]); // Jugadores del equipo local
    const [awayPlayers, setAwayPlayers] = useState([]); // Jugadores del equipo visitante

    useEffect(() => {
        loadMatchDetails();
        loadResult();
        loadEvents();
    }, [matchId]);

    const loadMatchDetails = async () => {
        try {
            console.log("Loading match details for ID:", matchId);
            const matches = await getMatches();
            const found = matches.find(m => m.id === parseInt(matchId));
            if (found) {
                console.log("Match found:", found);
                setMatch(found);
                // Cargar jugadores de ambos equipos
                const hPlayers = await getPlayersByTeam(found.homeTeam.id);
                const aPlayers = await getPlayersByTeam(found.awayTeam.id);
                setHomePlayers(hPlayers);
                setAwayPlayers(aPlayers);
            }
        } catch (error) { console.error("Error loading match details:", error); }
    };

    const loadResult = async () => {
        try {
            const data = await getMatchResult(matchId);
            if (data) setResult(data);
        } catch (error) { console.error(error); }
    };

    const loadEvents = async () => {
        try {
            const data = await getMatchEvents(matchId);
            setEvents(data);
        } catch (error) { console.error(error); }
    };

    const handleRegisterResult = async () => {
        try {
            if (result.id) {
                await updateMatchResult(result.id, { matchId, ...result }); // { matchId, ...result } = Empaqueta datos
                alert("Resultado actualizado correctamente");
            } else {
                await registerMatchResult({ matchId, ...result });
                alert("Resultado registrado correctamente");
            }
            loadResult();
        } catch (error) {
            alert("Error al registrar/actualizar resultado: " + error.message);
        }
    };

    const handleRegisterEvent = async (e) => {
        e.preventDefault();
        if (!newEvent.playerId) {
            alert("Por favor selecciona un jugador");
            return;
        }
        try {
            await registerEvent({ matchId, ...newEvent });
            setNewEvent({ ...newEvent, minute: ""});
            alert("Evento registrado correctamente");
            loadEvents();
        } catch (error) {
            console.error(error);
            alert("Error al registrar evento: " + (error.response?.data?.message || "Servidor no disponible"));
        }
    };

    const handleDeleteEvent = async (eventId) => {
        try {
            await deleteEvent(eventId);
            alert("Evento eliminado correctamente");
            loadEvents();
        } catch (error) {
            console.error(error);
            alert("Error al eliminar evento: " + (error.response?.data?.message || "Servidor no disponible"));
        }
    };

    if (!match) return <div>Cargando partido...</div>;

    // Combinar listas de jugadores para el selector único
    const allMatchPlayers = [
        ...homePlayers.map(p => ({ ...p, teamLabel: "LOCAL" })),
        ...awayPlayers.map(p => ({ ...p, teamLabel: "VISITA" }))
    ];

    return (
        <div className="match-report-page">
            <Link to="/fixtures" style={{ textDecoration: 'none', color: '#64748b' }}>&larr; Volver al Fixture</Link>
            
            <div className="card" style={{ marginTop: '20px', textAlign: 'center', background: '#1e293b', color: 'white' }}>
                <h2>Partido #{match.id}</h2>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '2rem', gap: '20px' }}>
                    <span>{match.homeTeam?.name || match.homeTeamId}</span>
                    <span style={{ color: '#94a3b8' }}>vs</span>
                    <span>{match.awayTeam?.name || match.awayTeamId}</span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {/* Result Section */}
                <div className="card">
                    <h3>Resultados del Partido</h3>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <div style={{ flex: 1 }}>
                            <label>Goles Local</label>
                            <input 
                                type="number" 
                                value={result.homeGoals} 
                                onChange={(e) => setResult({...result, homeGoals: parseInt(e.target.value) || 0})}
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label>Goles Visita</label>
                            <input 
                                type="number" 
                                value={result.awayGoals} 
                                onChange={(e) => setResult({...result, awayGoals: parseInt(e.target.value) || 0})}
                            />
                        </div>
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }} onClick={handleRegisterResult}>
                        Confirmar Resultado Oficial
                    </button>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '10px' }}>
                        Nota: Solo se permite un resultado oficial por partido.
                    </p>
                </div>

                {/* Events Section */}
                <div className="card">
                    <h3>Registrar Evento</h3>
                    <form onSubmit={handleRegisterEvent}>
                        <label>Tipo de Evento</label>
                        <select 
                            value={newEvent.eventType} 
                            onChange={(e) => setNewEvent({...newEvent, eventType: e.target.value})}
                        >
                            <option value="GOAL">⚽ Gol</option>
                            <option value="YELLOW_CARD">🟨 Tarjeta Amarilla</option>
                            <option value="RED_CARD">🟥 Tarjeta Roja</option>
                        </select>
                        <label>Minuto</label>
                        <input 
                            type="number" 
                            placeholder="Minuto (1-120)" 
                            value={newEvent.minute}
                            onChange={(e) => setNewEvent({...newEvent, minute: parseInt(e.target.value)})}
                            required
                        />
                        <label>Jugador (Camiseta - Nombre)</label>
                        <select 
                            value={newEvent.playerId} 
                            onChange={(e) => setNewEvent({...newEvent, playerId: e.target.value})}
                            required
                        >
                            <option value="">-- Seleccionar Jugador --</option>
                            {allMatchPlayers.map(p => (
                                <option key={p.id} value={p.id}>
                                    {p.jerseyNumber} - {p.name} ({p.teamLabel})
                                </option>
                            ))}
                        </select>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>Registrar Evento</button>
                    </form>
                </div>
            </div>

            <div className="card">
                <h3>Cronología del Partido</h3>
                <ul>
                    {events.map((ev, idx) => {
                        const player = allMatchPlayers.find(p => p.id === parseInt(ev.playerId));
                        return (
                            <li key={idx} style={{ padding: '10px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between' }}>
                                <div style={{width:"70%" }}>
                                <strong>{ev.minute}'</strong> - {ev.eventType} 
                                <span style={{ marginLeft: '10px',fontWeight: 'bold'}}>
                                    {player ? `${player.name} (#${player.jerseyNumber})` : `ID Jugador: ${ev.playerId}`}
                                </span>
                                </div>
                                <span>
                                    <button style={{ backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '8px 13px', borderRadius: '5px', cursor: 'pointer' }} onClick={() => handleDeleteEvent(ev.id)}>Eliminar</button>
                                </span>
                            </li>
                        );
                    })}
                    {events.length === 0 && <li>No hay eventos registrados.</li>}
                </ul>
            </div>
        </div>
    );
};

export default MatchReportPage;
