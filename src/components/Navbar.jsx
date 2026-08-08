import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const navLinkClass = ({ isActive }) =>
        isActive ? 'navbar-nav-link active' : 'navbar-nav-link';

    return (
        <nav className="navbar">
            <NavLink to="/" className="navbar-brand" end>
                BookingApp
            </NavLink>

            <div className="navbar-center">
                <NavLink to="/" className={navLinkClass} end>
                    Providers
                </NavLink>
                {user && user.role === 'CUSTOMER' && (
                    <NavLink to="/my-appointments" className={navLinkClass}>
                        Τα ραντεβού μου
                    </NavLink>
                )}
                {user && user.role === 'PROVIDER' && (
                    <NavLink to="/provider-dashboard" className={navLinkClass}>
                        Το πρόγραμμά μου
                    </NavLink>
                )}
            </div>

            <div className="navbar-right">
                {!user && (
                    <>
                        <NavLink to="/login" className="navbar-auth-link">
                            Σύνδεση
                        </NavLink>
                        <NavLink to="/register" className="navbar-auth-button">
                            Εγγραφή
                        </NavLink>
                    </>
                )}

                {user && (
                    <>
                        <span className="navbar-user">{user.email}</span>
                        <button onClick={handleLogout}>Αποσύνδεση</button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;