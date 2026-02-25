import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import MainAdminDashboard from './pages/MainAdminDashboard';
import ZonalAdminDashboard from './pages/ZonalAdminDashboard';
import PoliticianDashboard from './pages/PoliticianDashboard';
import UserDashboard from './pages/UserDashboard';
import IssueDetailsPage from './pages/IssueDetailsPage';
import ModeratorDashboard from './pages/ModeratorDashboard';

const ProtectedRoute = ({ children, roles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<LandingPage />} />
        <Route path="login" element={<LoginPage />} />

        <Route
          path="main-admin/*"
          element={
            <ProtectedRoute roles={['MAIN_ADMIN']}>
              <MainAdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="zonal-admin/*"
          element={
            <ProtectedRoute roles={['ZONAL_ADMIN']}>
              <ZonalAdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="politician/*"
          element={
            <ProtectedRoute roles={['POLITICIAN']}>
              <PoliticianDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="civilian/*"
          element={
            <ProtectedRoute roles={['CIVILIAN']}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="moderator/*"
          element={
            <ProtectedRoute roles={['MODERATOR']}>
              <ModeratorDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="issue/:id" element={<IssueDetailsPage />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
