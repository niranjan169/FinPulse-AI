import React, { createContext, useContext, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CustomerRisk from './pages/CustomerRisk';
import CustomerProfile from './pages/CustomerProfile';
import Recommendations from './pages/Recommendations';
import CampaignManager from './pages/CampaignManager';
import AIInsights from './pages/AIInsights';
import Simulator from './pages/Simulator';
import FraudSignals from './pages/FraudSignals';
import AdminPanel from './pages/AdminPanel';
import Reports from './pages/Reports';
import Layout from './components/Layout';

export const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export default function App() {
  const [user, setUser] = useState(null);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/" element={user ? <Layout /> : <Navigate to="/login" />}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="customers" element={<CustomerRisk />} />
            <Route path="customers/:id" element={<CustomerProfile />} />
            <Route path="recommendations" element={<Recommendations />} />
            <Route path="campaigns" element={<CampaignManager />} />
            <Route path="insights" element={<AIInsights />} />
            <Route path="simulator" element={<Simulator />} />
            <Route path="fraud" element={<FraudSignals />} />
            <Route path="admin" element={user?.role === 'Admin' ? <AdminPanel /> : <Navigate to="/dashboard" />} />
            <Route path="reports" element={<Reports />} />
          </Route>
          <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}
