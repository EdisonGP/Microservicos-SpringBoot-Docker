import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getPlayersByTeam, createPlayer, updatePlayer, deletePlayer, getTeams } from "../api/coreService";
import Modal from "../components/Modal";

const PlayersPage = () => {
    const { teamId } = useParams();
    const [players, setPlayers] = useState([]);
    const [teamName, setTeamName] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPlayer, setEditingPlayer] = useState(null);
    const [formData, setFormData] = useState({ name: "", jerseyNumber: "" });

    useEffect(() => {
        loadPlayers();
        loadTeamInfo();
    }, [teamId]);

    const loadTeamInfo = async () => {
        try {
            const teams = await getTeams();
            const team = teams.find(t => t.id === parseInt(teamId));
            setTeamName(team ? team.name : `Equipo ${teamId}`);
        } catch (error) {
            console.error("Error cargando equipo:", error);
        }
    };

    const loadPlayers = async () => {
        try {
            const data = await getPlayersByTeam(teamId);
            setPlayers(data);
        } catch (error) {
            console.error("Error cargando jugadores:", error);
        }
    };

    const openModal = (player = null) => {
        setEditingPlayer(player);
        setFormData(player ? { name: player.name, jerseyNumber: player.jerseyNumber } : { name: "", jerseyNumber: "" });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingPlayer(null);
        setFormData({ name: "", jerseyNumber: "" });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.name.trim() || !formData.jerseyNumber) {
            alert("Todos los campos son obligatorios");
            return;
        }

        try {
            if (editingPlayer) {
                await updatePlayer(editingPlayer.id, formData);
                alert("Jugador actualizado correctamente");
            } else {
                await createPlayer(teamId, formData);
                alert("Jugador registrado correctamente");
            }
            closeModal();
            loadPlayers();
        } catch (error) {
            console.error(error);
            alert("Error al guardar jugador");
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("¿Estás seguro de eliminar este jugador?")) return;

        try {
            await deletePlayer(id);
            alert("Jugador eliminado correctamente");
            loadPlayers();
        } catch (error) {
            console.error(error);
            alert("Error al eliminar jugador");
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ marginBottom: '20px' }}>
                <Link to="/teams" style={{ textDecoration: 'none', color: '#64748b', marginBottom: '10px', display: 'inline-block' }}>
                    ← Volver a Equipos
                </Link>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Jugadores: {teamName}</h1>
                <button
                    onClick={() => openModal()}
                    style={{
                        backgroundColor: '#3b82f6',
                        color: 'white',
                        padding: '10px 20px',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    + Nuevo Jugador
                </button>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ backgroundColor: '#f1f5f9' }}>
                        <tr>
                            <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>ID</th>
                            <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>Nombre</th>
                            <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold' }}>Número</th>
                            <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold' }}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {players.map((player) => (
                            <tr key={player.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                <td style={{ padding: '12px' }}>{player.id}</td>
                                <td style={{ padding: '12px', fontWeight: 'bold' }}>{player.name}</td>
                                <td style={{ padding: '12px', textAlign: 'center' }}>{player.jerseyNumber || 'N/A'}</td>
                                <td style={{ padding: '12px', textAlign: 'center' }}>
                                    <button
                                        onClick={() => openModal(player)}
                                        style={{
                                            backgroundColor: '#f59e0b',
                                            color: 'white',
                                            padding: '6px 12px',
                                            border: 'none',
                                            borderRadius: '4px',
                                            marginRight: '8px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Editar
                                    </button>
                                    <button
                                        onClick={() => handleDelete(player.id)}
                                        style={{
                                            backgroundColor: '#ef4444',
                                            color: 'white',
                                            padding: '6px 12px',
                                            border: 'none',
                                            borderRadius: '4px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {players.length === 0 && (
                    <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
                        No hay jugadores en este equipo
                    </div>
                )}
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingPlayer ? "Editar Jugador" : "Nuevo Jugador"}>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                            Nombre del Jugador *
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Ej: Lionel Messi"
                            style={{
                                width: '100%',
                                padding: '10px',
                                border: '1px solid #cbd5e1',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                            Número de Camiseta *
                        </label>
                        <input
                            type="number"
                            min="1"
                            max="99"
                            value={formData.jerseyNumber}
                            onChange={(e) => setFormData({ ...formData, jerseyNumber: e.target.value })}
                            placeholder="Ej: 10"
                            style={{
                                width: '100%',
                                padding: '10px',
                                border: '1px solid #cbd5e1',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                            required
                        />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
                        <button
                            type="button"
                            onClick={closeModal}
                            style={{
                                padding: '10px 20px',
                                border: '1px solid #cbd5e1',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                backgroundColor: 'white'
                            }}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            style={{
                                padding: '10px 20px',
                                backgroundColor: '#3b82f6',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}
                        >
                            {editingPlayer ? "Actualizar" : "Guardar"}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default PlayersPage;
