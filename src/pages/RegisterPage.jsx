import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../api/authApi.js';
import { useAuth } from '../context/AuthContext.jsx';

const PROVIDER_CATEGORIES = ['DOCTOR', 'TUTOR', 'TRAINER', 'HAIRDRESSER', 'TECHNICIAN', 'OTHER'];

function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [role, setRole] = useState('CUSTOMER');
    const [providerCategory, setProviderCategory] = useState('DOCTOR');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const payload = {
            email,
            password,
            fullName,
            role,
            ...(role === 'PROVIDER' && { providerCategory }),
        };

        try {
            const response = await registerUser(payload);
            login(response);
            navigate('/');
        } catch (err) {
            const message = err.response?.data?.error || 'Κάτι πήγε στραβά. Δοκίμασε ξανά.';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <h2>Εγγραφή</h2>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Ονοματεπώνυμο</label>
                    <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Κωδικός</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                    />
                </div>

                <div className="form-group">
                    <label>Είμαι:</label>
                    <select value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="CUSTOMER">Πελάτης</option>
                        <option value="PROVIDER">Πάροχος υπηρεσίας</option>
                    </select>
                </div>

                {role === 'PROVIDER' && (
                    <div className="form-group">
                        <label>Κατηγορία</label>
                        <select
                            value={providerCategory}
                            onChange={(e) => setProviderCategory(e.target.value)}
                        >
                            {PROVIDER_CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {error && <p className="error-message">{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? 'Εγγραφή...' : 'Εγγραφή'}
                </button>
            </form>

            <p>
                Έχεις ήδη λογαριασμό; <Link to="/login">Σύνδεση</Link>
            </p>
        </div>
    );
}

export default RegisterPage;