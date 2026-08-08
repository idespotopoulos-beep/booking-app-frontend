import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import ProvidersListPage from './pages/ProvidersListPage.jsx';
import ProviderProfilePage from './pages/ProviderProfilePage.jsx';
import CustomerDashboardPage from './pages/CustomerDashboardPage.jsx';
import ProviderDashboardPage from './pages/ProviderDashboardPage.jsx';
import './App.css';

function App() {
  return (
      <>
        <Navbar />
        <div className="page-container">
          <Routes>
            <Route path="/" element={<ProvidersListPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/providers/:id" element={<ProviderProfilePage />} />
            <Route path="/my-appointments" element={<CustomerDashboardPage />} />
            <Route path="/provider-dashboard" element={<ProviderDashboardPage />} />
          </Routes>
        </div>
      </>
  );
}

export default App;