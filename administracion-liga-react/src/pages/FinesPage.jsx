import { useState, useEffect } from "react";
import { getFines } from "../api/financeService";

const FinesPage = () => {
    const [fines, setFines] = useState([]);

    useEffect(() => {
        loadFines();
    }, []);

    const loadFines = async () => {
        try {
            const data = await getFines();
            setFines(data);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="fines-page">
            <h2>Gestión de Multas</h2>
            <div className="card">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '2px solid #f1f5f9' }}>
                            <th style={{ padding: '10px' }}>ID</th>
                            <th style={{ padding: '10px' }}>Jugador ID</th>
                            <th style={{ padding: '10px' }}>Monto</th>
                            <th style={{ padding: '10px' }}>Razón</th>
                            <th style={{ padding: '10px' }}>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {fines.map(fine => (
                            <tr key={fine.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                <td style={{ padding: '10px' }}>{fine.id}</td>
                                <td style={{ padding: '10px' }}>{fine.playerId}</td>
                                <td style={{ padding: '10px', color: '#ef4444', fontWeight: 'bold' }}>${fine.amount}</td>
                                <td style={{ padding: '10px' }}>{fine.reason}</td>
                                <td style={{ padding: '10px' }}>
                                    <span style={{ 
                                        padding: '4px 8px', 
                                        borderRadius: '12px', 
                                        backgroundColor: fine.paid ? '#dcfce7' : '#fee2e2',
                                        color: fine.paid ? '#166534' : '#991b1b',
                                        fontSize: '0.8rem'
                                    }}>
                                        {fine.paid ? "PAGADO" : "PENDIENTE"}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {fines.length === 0 && <p style={{ textAlign: 'center', color: '#94a3b8', padding: '20px' }}>No hay multas registradas.</p>}
            </div>
        </div>
    );
};

export default FinesPage;
