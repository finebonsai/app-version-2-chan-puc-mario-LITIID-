import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BlogList from './pages/BlogList';
import BlogDetail from './pages/BlogDetail';
import ProfessionalsList from './pages/ProfessionalsList';
import ProfessionalDetail from './pages/ProfessionalDetail';
import DashboardUser from './pages/DashboardUser';
import DashboardProfessional from './pages/DashboardProfessional';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Public Routes */}
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="blogs" element={<BlogList />} />
          <Route path="blogs/:id" element={<BlogDetail />} />
          <Route path="professionals" element={<ProfessionalsList />} />
          <Route path="professionals/:id" element={<ProfessionalDetail />} />

          {/* Protected Routes for Users */}
          <Route element={<ProtectedRoute allowedRoles={['user', 'admin']} />}>
            <Route path="dashboard/user" element={<DashboardUser />} />
          </Route>

          {/* Protected Routes for Professionals */}
          <Route element={<ProtectedRoute allowedRoles={['professional', 'admin']} />}>
            <Route path="dashboard/professional" element={<DashboardProfessional />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;