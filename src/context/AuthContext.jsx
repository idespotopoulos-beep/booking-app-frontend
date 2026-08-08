import { createContext, useContext, useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userId = localStorage.getItem('userId');
        const email = localStorage.getItem('email');
        const role = localStorage.getItem('role');

        if (token && userId && email && role) {
            setUser({ token, userId, email, role });
        }
        setLoading(false);
    }, []);

    const login = (authResponse) => {
        localStorage.setItem('token', authResponse.token);
        localStorage.setItem('userId', authResponse.userId);
        localStorage.setItem('email', authResponse.email);
        localStorage.setItem('role', authResponse.role);
        setUser({
            token: authResponse.token,
            userId: authResponse.userId,
            email: authResponse.email,
            role: authResponse.role,
        });
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('email');
        localStorage.removeItem('role');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}