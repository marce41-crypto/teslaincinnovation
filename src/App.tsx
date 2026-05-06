import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import VehiclesPage from './pages/VehiclesPage';
import InnovationPage from './pages/InnovationPage';
import EnergyPage from './pages/EnergyPage';
import GiveawaysPage from './pages/GiveawaysPage';
import CommunityPage from './pages/CommunityPage';
import ServicesPage from './pages/ServicesPage';
import ShopPage from './pages/ShopPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import CybersecurityPage from './pages/CybersecurityPage';
import DeliveryPage from './pages/DeliveryPage';
import ContactPage from './pages/ContactPage';
import AboutUsPage from './pages/AboutUsPage';
import VehicleCustomizationPage from './pages/VehicleCustomizationPage';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen">
          <Navigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/vehicles" element={<VehiclesPage />} />
            <Route path="/innovation" element={<InnovationPage />} />
            <Route path="/energy" element={<EnergyPage />} />
            <Route path="/giveaways" element={<GiveawaysPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/cybersecurity" element={<CybersecurityPage />} />
            <Route path="/delivery" element={<DeliveryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/customization" element={<VehicleCustomizationPage />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}
