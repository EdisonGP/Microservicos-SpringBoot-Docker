import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getReferees, createReferee, updateReferee, deleteReferee } from "../api/coreService";
import Modal from "../components/Modal";

const RefereesPage = () => {
    const [referees, setReferees] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingReferee, setEditingReferee] = useState(null);
    const [formData, setFormData] = useState({ name: "" });

    useEffect(() => {
        loadReferees();
    }, []);

    const loadReferees = async () => {
        try {
            const data = await getReferees();
            setReferees(data);
        } catch (error) {
            console.error("Error cargando árbitros:", error);
        }
    };

    const openModal = (referee = null) => {
        setEditingReferee(referee);
        setFormData(referee ? { name: referee.name } : { name: "" });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingReferee(null);
        setFormData({ name: "" });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.name.trim()) {
            alert("El nombre del árbitro es obligatorio");
            return;
        }

        try {
            if (editingReferee) {
                await updateReferee(editingReferee.id, formData);
                alert("Árbitro actualizado correctamente");
            } else {
                await createReferee(formData);
                alert("Árbitro registrado correctamente");
            }
            closeModal();
            loadReferees();
        } catch (error) {
            console.error(error);
            alert("Error al guardar árbitro");
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("¿Estás seguro de eliminar este árbitro?")) return;

        try {
            await deleteReferee(id);
            alert("Árbitro eliminado correctamente");
            loadReferees();
        } catch (error) {
            console.error(error);
            alert("Error al eliminar árbitro");
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Gestión de Árbitros</h1>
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
                    + Nuevo Árbitro
                </button>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ backgroundColor: '#f1f5f9' }}>
                        <tr>
                            <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>ID</th>
                            <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold' }}>Nombre</th>
                            <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold' }}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {referees.map((referee) => (
                            <tr key={referee.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                <td style={{ padding: '12px' }}>{referee.id}</td>
                                <td style={{ padding: '12px' }}>{referee.name}</td>
                                <td style={{ padding: '12px', textAlign: 'center' }}>
                                    <button
                                        onClick={() => openModal(referee)}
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
                                        onClick={() => handleDelete(referee.id)}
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
                {referees.length === 0 && (
                    <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
                        No hay árbitros registrados
                    </div>
                )}
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingReferee ? "Editar Árbitro" : "Nuevo Árbitro"}>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                            Nombre del Árbitro *
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Ej: Juan Pérez"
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
                            {editingReferee ? "Actualizar" : "Guardar"}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default RefereesPage;
