import { useState, useEffect } from "react";
import { getFines, createFine, updateFine, deleteFine, getPayments, createPayment, updatePayment, deletePayment } from "../api/financeService";
import { getTeams, getPlayers } from "../api/coreService";
import Modal from "../components/Modal";
import "./FinancePage.css";

const FinancePage = () => {
    const [activeTab, setActiveTab] = useState("payments");
    const [payments, setPayments] = useState([]);
    const [fines, setFines] = useState([]);
    const [teams, setTeams] = useState([]);
    const [players, setPlayers] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentRecord, setCurrentRecord] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (activeTab === "payments") {
            loadPayments();
        } else {
            loadFines();
        }
    }, [activeTab]);

    useEffect(() => {
        loadInitialData();
    }, []);

    const loadInitialData = async () => {
        try {
            const [teamsData, playersData] = await Promise.all([getTeams(), getPlayers()]);
            setTeams(teamsData);
            setPlayers(playersData);
        } catch (error) {
            console.error("Error loading initial data:", error);
        }
    };

    const loadPayments = async () => {
        try {
            const data = await getPayments();
            setPayments(data);
        } catch (error) {
            console.error("Error loading payments:", error);
        }
    };

    const loadFines = async () => {
        try {
            const data = await getFines();
            setFines(data);
        } catch (error) {
            console.error("Error loading fines:", error);
        }
    };

    const handleCreate = () => {
        setCurrentRecord(activeTab === "payments" ? { equipoId: "", monto: "", concepto: "" } : { jugadorId: "", monto: "", motivo: "" });
        setIsEditing(false);
        setIsModalOpen(true);
    };

    const handleEdit = (record) => {
        setCurrentRecord(record);
        setIsEditing(true);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de eliminar este registro?")) {
            try {
                if (activeTab === "payments") {
                    await deletePayment(id);
                    loadPayments();
                } else {
                    await deleteFine(id);
                    loadFines();
                }
            } catch (error) {
                console.error("Error deleting record:", error);
            }
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (activeTab === "payments") {
                if (isEditing) {
                    await updatePayment(currentRecord.id, currentRecord);
                } else {
                    await createPayment(currentRecord);
                }
                loadPayments();
            } else {
                if (isEditing) {
                    await updateFine(currentRecord.id, currentRecord);
                } else {
                    await createFine(currentRecord);
                }
                loadFines();
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error("Error saving record:", error);
        }
    };

    return (
        <div className="finance-page">
            <div className="header-actions">
                <h2>Gestión de Finanzas</h2>
                <button className="btn-primary" onClick={handleCreate}>
                    + Nuevo {activeTab === "payments" ? "Pago" : "Multa"}
                </button>
            </div>

            <div className="tabs">
                <button 
                    className={activeTab === "payments" ? "active" : ""} 
                    onClick={() => setActiveTab("payments")}
                >
                    Pagos
                </button>
                <button 
                    className={activeTab === "fines" ? "active" : ""} 
                    onClick={() => setActiveTab("fines")}
                >
                    Multas
                </button>
            </div>

            <div className="card">
                <table className="finance-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>{activeTab === "payments" ? "Equipo ID" : "Jugador ID"}</th>
                            <th>Monto</th>
                            <th>{activeTab === "payments" ? "Concepto" : "Motivo"}</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(activeTab === "payments" ? payments : fines).map(item => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{activeTab === "payments" ? item.equipoId : item.jugadorId}</td>
                                <td className="amount">${item.monto}</td>
                                <td>{activeTab === "payments" ? item.concepto : item.motivo}</td>
                                <td>
                                    <button className="btn-edit" onClick={() => handleEdit(item)}>Editar</button>
                                    <button className="btn-delete" onClick={() => handleDelete(item.id)}>Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {(activeTab === "payments" ? payments : fines).length === 0 && (
                    <p className="empty-message">No hay registros encontrados.</p>
                )}
            </div>

            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)}
                title={isEditing ? `Editar ${activeTab === "payments" ? "Pago" : "Multa"}` : `Nuevo ${activeTab === "payments" ? "Pago" : "Multa"}`}
            >
                <form onSubmit={handleSave} className="finance-form">
                    <div className="form-group">
                        <label>{activeTab === "payments" ? "Equipo" : "Jugador"}</label>
                        <select 
                            value={activeTab === "payments" ? currentRecord?.equipoId : currentRecord?.jugadorId} 
                            onChange={(e) => setCurrentRecord({ ...currentRecord, [activeTab === "payments" ? "equipoId" : "jugadorId"]: e.target.value })}
                            required
                        >
                            <option value="">Seleccione un {activeTab === "payments" ? "equipo" : "jugador"}</option>
                            {activeTab === "payments" ? (
                                teams.map(team => (
                                    <option key={team.id} value={team.id}>{team.name}</option>
                                ))
                            ) : (
                                players.map(player => (
                                    <option key={player.id} value={player.id}>{player.name} ({player.team?.name})</option>
                                ))
                            )}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Monto</label>
                        <input 
                            type="number" 
                            step="0.01"
                            value={currentRecord?.monto} 
                            onChange={(e) => setCurrentRecord({ ...currentRecord, monto: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>{activeTab === "payments" ? "Concepto" : "Motivo"}</label>
                        <input 
                            type="text" 
                            value={activeTab === "payments" ? currentRecord?.concepto : currentRecord?.motivo} 
                            onChange={(e) => setCurrentRecord({ ...currentRecord, [activeTab === "payments" ? "concepto" : "motivo"]: e.target.value })}
                            required
                        />
                    </div>
                    <div className="modal-actions">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">Cancelar</button>
                        <button type="submit" className="btn-primary">Guardar</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default FinancePage;
