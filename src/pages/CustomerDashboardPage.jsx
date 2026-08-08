import { useState, useEffect } from 'react';
import { getMyAppointmentsAsCustomer, cancelAppointment } from '../api/appointmentApi.js';

function CustomerDashboardPage() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [actionMessage, setActionMessage] = useState('');

    const loadAppointments = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await getMyAppointmentsAsCustomer();
            setAppointments(data);
        } catch {
            setError('Δεν ήταν δυνατή η φόρτωση των ραντεβού.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAppointments();
    }, []);

    const handleCancel = async (id) => {
        setActionMessage('');
        try {
            await cancelAppointment(id);
            setActionMessage('Το ραντεβού ακυρώθηκε.');
            loadAppointments();
        } catch (err) {
            const message = err.response?.data?.error || 'Δεν ήταν δυνατή η ακύρωση.';
            setActionMessage(message);
        }
    };

    if (loading) return <p>Φόρτωση...</p>;
    if (error) return <p className="error-message">{error}</p>;

    return (
        <div>
            <h2>Τα ραντεβού μου</h2>

            {actionMessage && <p>{actionMessage}</p>}

            {appointments.length === 0 && <p>Δεν έχεις κλεισμένα ραντεβού.</p>}

            <div className="appointments-list">
                {appointments.map((a) => (
                    <div key={a.id} className="appointment-card">
                        <h3>{a.serviceName}</h3>
                        <p>Πάροχος: {a.providerName}</p>
                        <p>Ώρα: {new Date(a.startTime).toLocaleString('el-GR')}</p>
                        <p>Κατάσταση: <strong>{a.status}</strong></p>

                        {a.status === 'CONFIRMED' && (
                            <button onClick={() => handleCancel(a.id)}>Ακύρωση</button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CustomerDashboardPage;