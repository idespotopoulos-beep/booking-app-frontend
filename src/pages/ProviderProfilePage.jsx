import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProviderById } from '../api/providerApi.js';
import { getAllServiceOfferings } from '../api/serviceOfferingApi.js';
import { getSlotsByProvider } from '../api/availabilitySlotApi.js';
import { createAppointment } from '../api/appointmentApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { categoryLabel } from '../utils/categoryLabels.js';

function ProviderProfilePage() {
    const { id } = useParams();
    const { user } = useAuth();

    const [provider, setProvider] = useState(null);
    const [offerings, setOfferings] = useState([]);
    const [slots, setSlots] = useState([]);

    const [selectedOfferingId, setSelectedOfferingId] = useState('');
    const [selectedSlotId, setSelectedSlotId] = useState('');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [bookingMessage, setBookingMessage] = useState('');
    const [booking, setBooking] = useState(false);

    const loadData = async () => {
        setLoading(true);
        setError('');
        try {
            const [providerData, offeringsData, slotsData] = await Promise.all([
                getProviderById(id),
                getAllServiceOfferings(id),
                getSlotsByProvider(id, true),
            ]);
            setProvider(providerData);
            setOfferings(offeringsData);
            setSlots(slotsData);
        } catch {
            setError('Δεν ήταν δυνατή η φόρτωση των στοιχείων.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const handleBooking = async (e) => {
        e.preventDefault();
        setBookingMessage('');

        if (!selectedOfferingId || !selectedSlotId) {
            setBookingMessage('Επίλεξε υπηρεσία και ώρα.');
            return;
        }

        setBooking(true);
        try {
            await createAppointment({
                serviceOfferingId: Number(selectedOfferingId),
                slotId: Number(selectedSlotId),
            });
            setBookingMessage('Το ραντεβού κλείστηκε επιτυχώς!');
            setSelectedOfferingId('');
            setSelectedSlotId('');
            loadData();
        } catch (err) {
            const message = err.response?.data?.error || 'Κάτι πήγε στραβά με την κράτηση.';
            setBookingMessage(message);
        } finally {
            setBooking(false);
        }
    };

    if (loading) {
        return (
            <div className="page-container">
                <p>Φόρτωση...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="page-container">
                <p className="error-message">{error}</p>
            </div>
        );
    }

    if (!provider) {
        return (
            <div className="page-container">
                <p>Ο πάροχος δεν βρέθηκε.</p>
            </div>
        );
    }

    const initials = provider.fullName
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <>
            <div className="page-hero provider-hero">
                <div className="provider-hero-avatar">{initials}</div>
                <div>
                    <h2>{provider.fullName}</h2>
                    <span className="provider-category provider-category-light">
            {categoryLabel(provider.category)}
          </span>
                </div>
            </div>

            <div className="page-container">
                <div className="profile-grid">
                    <div className="profile-main">
                        <section>
                            <h3>Σχετικά</h3>
                            {provider.bio ? <p>{provider.bio}</p> : <p>Δεν υπάρχει διαθέσιμη περιγραφή.</p>}
                            {provider.phone && (
                                <p>
                                    <strong>Τηλέφωνο:</strong> {provider.phone}
                                </p>
                            )}
                        </section>

                        <section>
                            <h3>Υπηρεσίες</h3>
                            {offerings.length === 0 && <p>Δεν υπάρχουν διαθέσιμες υπηρεσίες.</p>}
                            <ul>
                                {offerings.map((o) => (
                                    <li key={o.id}>
                                        <span>{o.name}</span>
                                        <span>
                      {o.durationMinutes} λεπτά — {o.price}€
                    </span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>

                    <div className="profile-side">
                        {user && user.role === 'CUSTOMER' && (
                            <div className="booking-section">
                                <h3>Κλείσε ραντεβού</h3>

                                {slots.length === 0 && (
                                    <p>Δεν υπάρχουν διαθέσιμα ραντεβού αυτή τη στιγμή.</p>
                                )}

                                {slots.length > 0 && (
                                    <form onSubmit={handleBooking}>
                                        <div className="form-group">
                                            <label>Υπηρεσία</label>
                                            <select
                                                value={selectedOfferingId}
                                                onChange={(e) => setSelectedOfferingId(e.target.value)}
                                            >
                                                <option value="">-- Επίλεξε υπηρεσία --</option>
                                                {offerings.map((o) => (
                                                    <option key={o.id} value={o.id}>
                                                        {o.name} ({o.durationMinutes} λεπτά, {o.price}€)
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="form-group">
                                            <label>Διαθέσιμη ώρα</label>
                                            <select
                                                value={selectedSlotId}
                                                onChange={(e) => setSelectedSlotId(e.target.value)}
                                            >
                                                <option value="">-- Επίλεξε ώρα --</option>
                                                {slots.map((s) => (
                                                    <option key={s.id} value={s.id}>
                                                        {new Date(s.startTime).toLocaleString('el-GR')}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {bookingMessage && <p>{bookingMessage}</p>}

                                        <button type="submit" disabled={booking}>
                                            {booking ? 'Κράτηση...' : 'Κλείσε ραντεβού'}
                                        </button>
                                    </form>
                                )}
                            </div>
                        )}

                        {!user && (
                            <div className="booking-section">
                                <h3>Θέλεις να κλείσεις ραντεβού;</h3>
                                <p>Συνδέσου ως πελάτης για να δεις τα διαθέσιμα ραντεβού.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

export default ProviderProfilePage;