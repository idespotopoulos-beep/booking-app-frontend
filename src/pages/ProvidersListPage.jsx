import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllProviders } from '../api/providerApi.js';
import { categoryLabel } from '../utils/categoryLabels.js';

const CATEGORIES = [
    { value: '', label: 'Όλες' },
    { value: 'DOCTOR', label: 'Γιατροί' },
    { value: 'TUTOR', label: 'Καθηγητές' },
    { value: 'TRAINER', label: 'Προπονητές' },
    { value: 'HAIRDRESSER', label: 'Κομμωτήρια' },
    { value: 'TECHNICIAN', label: 'Τεχνικοί' },
    { value: 'OTHER', label: 'Άλλο' },
];

const STEPS = [
    {
        title: 'Βρες πάροχο',
        text: 'Ψάξε ανάμεσα σε γιατρούς, καθηγητές, προπονητές και άλλους επαγγελματίες.',
    },
    {
        title: 'Επίλεξε ώρα',
        text: 'Δες τη διαθεσιμότητά του και διάλεξε την ώρα που σου ταιριάζει.',
    },
    {
        title: 'Κλείσε ραντεβού',
        text: 'Επιβεβαίωσε την κράτηση και είσαι έτοιμος. Απλό και γρήγορο.',
    },
];

function ProvidersListPage() {
    const [providers, setProviders] = useState([]);
    const [category, setCategory] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProviders = async () => {
            setLoading(true);
            setError('');
            try {
                const data = await getAllProviders(category || undefined);
                setProviders(data);
            } catch {
                setError('Δεν ήταν δυνατή η φόρτωση των providers.');
            } finally {
                setLoading(false);
            }
        };

        fetchProviders();
    }, [category]);

    return (
        <>
            <div className="page-hero">
                <h2>Βρες τον κατάλληλο επαγγελματία</h2>
                <p>Κλείσε ραντεβού online, γρήγορα και εύκολα.</p>
            </div>

            <div className="page-container">
                <div className="category-chips">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.value}
                            className={`category-chip ${category === cat.value ? 'active' : ''}`}
                            onClick={() => setCategory(cat.value)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {loading && <p>Φόρτωση...</p>}
                {error && <p className="error-message">{error}</p>}

                <div className="providers-grid">
                    {!loading && providers.length === 0 && <p>Δεν βρέθηκαν πάροχοι.</p>}

                    {providers.map((provider) => (
                        <Link
                            to={`/providers/${provider.id}`}
                            key={provider.id}
                            className="provider-card"
                        >
                            <h3>{provider.fullName}</h3>
                            <p className="provider-category">{categoryLabel(provider.category)}</p>
                            {provider.bio && <p>{provider.bio}</p>}
                        </Link>
                    ))}
                </div>

                <div className="how-it-works">
                    <h3>Πώς λειτουργεί</h3>
                    <div className="steps-grid">
                        {STEPS.map((step, i) => (
                            <div className="step-card" key={step.title}>
                                <div className="step-number">{i + 1}</div>
                                <h4>{step.title}</h4>
                                <p>{step.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default ProvidersListPage;