import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getTeams, createTeam, updateTeam, deleteTeam } from "../api/coreService";
import Modal from "../components/Modal";

const TeamsPage = () => {
    const [teams, setTeams] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTeam, setEditingTeam] = useState(null);
    const [formData, setFormData] = useState({ name: "", city: "" });

    useEffect(() => {
        loadTeams();
    }, []);

    const loadTeams = async () => {
        try {
            const data = await getTeams();
            setTeams(data);
        } catch (error) {
            console.error("Error cargando equipos:", error);
        }
    };

    const openModal = (team = null) => {
        setEditingTeam(team);
        setFormData(team ? { name: team.name, city: team.city } : { name: "", city: "" });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingTeam(null);
        setFormData({ name: "", city: "" });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.name.trim() || !formData.city.trim()) {
            alert("Todos los campos son obligatorios");
            return;
        }

        try {
            if (editingTeam) {
                await updateTeam(editingTeam.id, formData);
                alert("Equipo actualizado correctamente");
            } else {
                await createTeam(formData);
                alert("Equipo registrado correctamente");
            }
            closeModal();
            loadTeams();
        } catch (error) {
            console.error(error);
            alert("Error al guardar equipo");
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("¿Estás seguro de eliminar este equipo?")) return;

        try {
            await deleteTeam(id);
            alert("Equipo eliminado correctamente");
            loadTeams();
        } catch (error) {
            console.error(error);
            alert("Error al eliminar equipo");
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Gestión de Equipos</h1>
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
                    + Nuevo Equipo
                </button>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ backgroundColor: '#f1f5f9' }}>
                        <tr>
                            <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>ID</th>
                            <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>Nombre</th>
                            <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>Ciudad</th>
                            <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold' }}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {teams.map((team) => (
                            <tr key={team.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                <td style={{ padding: '12px' }}>{team.id}</td>
                                <td style={{ padding: '12px', fontWeight: 'bold' }}>{team.name}</td>
                                <td style={{ padding: '12px' }}>{team.city}</td>
                                <td style={{ padding: '12px', textAlign: 'center' }}>
                                    <Link
                                        to={`/teams/${team.id}/players`}
                                        style={{
                                            backgroundColor: '#06b6d4',
                                            color: 'white',
                                            padding: '6px 12px',
                                            border: 'none',
                                            borderRadius: '4px',
                                            marginRight: '8px',
                                            textDecoration: 'none',
                                            display: 'inline-block'
                                        }}
                                    >
                                        Jugadores
                                    </Link>
                                    <button
                                        onClick={() => openModal(team)}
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
                                        onClick={() => handleDelete(team.id)}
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
                {teams.length === 0 && (
                    <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
                        No hay equipos registrados
                    </div>
                )}
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingTeam ? "Editar Equipo" : "Nuevo Equipo"}>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                            Nombre del Equipo *
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Ej: Barcelona FC"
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
                            Ciudad *
                        </label>
                        <input
                            type="text"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            placeholder="Ej: Barcelona"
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
                            {editingTeam ? "Actualizar" : "Guardar"}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default TeamsPage;
