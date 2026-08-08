import { useState, useEffect } from 'react';
import { getMyProviderProfile } from '../api/providerApi.js';
import {
    getAllServiceOfferings,
    createServiceOffering,
    deleteServiceOffering,
} from '../api/serviceOfferingApi.js';
import { getSlotsByProvider, createSlot, deleteSlot } from '../api/availabilitySlotApi.js';
import { getMyAppointmentsAsProvider } from '../api/appointmentApi.js';

function ProviderDashboardPage() {
    const [provider, setProvider] = useState(null);
    const [offerings, setOfferings] = useState([]);
    const [slots, setSlots] = useState([]);
    const [appointments, setAppointments] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const [newOffering, setNewOffering] = useState({
        name: '',
        description: '',
        durationMinutes: 30,
        price: '',
    });

    const [newSlot, setNewSlot] = useState({ startTime: '', endTime: '' });

    const loadData = async () => {
        setLoading(true);
        setError('');
        try {
            const providerData = await getMyProviderProfile();
            setProvider(providerData);

            const [offeringsData, slotsData, appointmentsData] = await Promise.all([
                getAllServiceOfferings(providerData.id),
                getSlotsByProvider(providerData.id, false),
                getMyAppointmentsAsProvider(),
            ]);
            setOfferings(offeringsData);
            setSlots(slotsData);
            setAppointments(appointmentsData);
        } catch {
            setError('Δεν ήταν δυνατή η φόρτωση των στοιχείων.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleCreateOffering = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            await createServiceOffering({
                ...newOffering,
                durationMinutes: Number(newOffering.durationMinutes),
                price: Number(newOffering.price),
            });
            setMessage('Η υπηρεσία δημιουργήθηκε.');
            setNewOffering({ name: '', description: '', durationMinutes: 30, price: '' });
            loadData();
        } catch (err) {
            setMessage(err.response?.data?.error || 'Σφάλμα κατά τη δημιουργία υπηρεσίας.');
        }
    };

    const handleDeleteOffering = async (id) => {
        setMessage('');
        try {
            await deleteServiceOffering(id);
            setMessage('Η υπηρεσία διαγράφηκε.');
            loadData();
        } catch (err) {
            setMessage(err.response?.data?.error || 'Σφάλμα κατά τη διαγραφή.');
        }
    };

    const handleCreateSlot = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            await createSlot(newSlot);
            setMessage('Το slot δημιουργήθηκε.');
            setNewSlot({ startTime: '', endTime: '' });
            loadData();
        } catch (err) {
            setMessage(err.response?.data?.error || 'Σφάλμα κατά τη δημιουργία slot.');
        }
    };

    const handleDeleteSlot = async (id) => {
        setMessage('');
        try {
            await deleteSlot(id);
            setMessage('Το slot διαγράφηκε.');
            loadData();
        } catch (err) {
            setMessage(err.response?.data?.error || 'Σφάλμα κατά τη διαγραφή slot.');
        }
    };

    if (loading) return <p>Φόρτωση...</p>;
    if (error) return <p className="error-message">{error}</p>;

    return (
        <div>
            <h2>Το πρόγραμμά μου — {provider?.fullName}</h2>

            {message && <p>{message}</p>}

            <section>
                <h3>Οι υπηρεσίες μου</h3>
                <ul>
                    {offerings.map((o) => (
                        <li key={o.id}>
                            {o.name} — {o.durationMinutes} λεπτά — {o.price}€
                            <button onClick={() => handleDeleteOffering(o.id)}>Διαγραφή</button>
                        </li>
                    ))}
                </ul>

                <form onSubmit={handleCreateOffering}>
                    <h4>Νέα υπηρεσία</h4>
                    <div className="form-group">
                        <label>Όνομα</label>
                        <input
                            type="text"
                            value={newOffering.name}
                            onChange={(e) => setNewOffering({ ...newOffering, name: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Περιγραφή</label>
                        <input
                            type="text"
                            value={newOffering.description}
                            onChange={(e) =>
                                setNewOffering({ ...newOffering, description: e.target.value })
                            }
                        />
                    </div>
                    <div className="form-group">
                        <label>Διάρκεια (λεπτά)</label>
                        <input
                            type="number"
                            value={newOffering.durationMinutes}
                            onChange={(e) =>
                                setNewOffering({ ...newOffering, durationMinutes: e.target.value })
                            }
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Τιμή (€)</label>
                        <input
                            type="number"
                            step="0.01"
                            value={newOffering.price}
                            onChange={(e) => setNewOffering({ ...newOffering, price: e.target.value })}
                            required
                        />
                    </div>
                    <button type="submit">Δημιουργία υπηρεσίας</button>
                </form>
            </section>

            <section>
                <h3>Τα slots μου</h3>
                <ul>
                    {slots.map((s) => (
                        <li key={s.id}>
                            {new Date(s.startTime).toLocaleString('el-GR')} —{' '}
                            {new Date(s.endTime).toLocaleString('el-GR')} — <strong>{s.status}</strong>
                            {s.status === 'OPEN' && (
                                <button onClick={() => handleDeleteSlot(s.id)}>Διαγραφή</button>
                            )}
                        </li>
                    ))}
                </ul>

                <form onSubmit={handleCreateSlot}>
                    <h4>Νέο slot</h4>
                    <div className="form-group">
                        <label>Έναρξη</label>
                        <input
                            type="datetime-local"
                            value={newSlot.startTime}
                            onChange={(e) => setNewSlot({ ...newSlot, startTime: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Λήξη</label>
                        <input
                            type="datetime-local"
                            value={newSlot.endTime}
                            onChange={(e) => setNewSlot({ ...newSlot, endTime: e.target.value })}
                            required
                        />
                    </div>
                    <button type="submit">Δημιουργία slot</button>
                </form>
            </section>

            <section>
                <h3>Τα ραντεβού μου</h3>
                {appointments.length === 0 && <p>Δεν υπάρχουν ραντεβού ακόμα.</p>}
                <ul>
                    {appointments.map((a) => (
                        <li key={a.id}>
                            {a.customerName} — {a.serviceName} —{' '}
                            {new Date(a.startTime).toLocaleString('el-GR')} —{' '}
                            <strong>{a.status}</strong>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default ProviderDashboardPage;