import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import SignUp from './pages/SignUp.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Settings from './pages/Settings.jsx';
import Terms from './pages/Terms.jsx';
import Privacy from './pages/Privacy.jsx';
import { useAuthStore } from './store/useAuthStore.js';

export const AppRouter = () => {
 const {user} = useAuthStore();

 const isLoggedIn = user?.isLoggedIn || false;

  return (
    <BrowserRouter>
      <Routes>
        {/* Default route */}
        <Route
          path="/"
          element= {isLoggedIn ? (<Navigate to='/dashboard'/> ):( <Navigate to='/login' replace/>)}        />
       

        {/* Authentication Pages */}
        {/* <Route path="/signup" element={<SignUp />} /> */}
        <Route path="/login" element={<Login />} />

        {/* Workspace Pages */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />

        {/* Legal Pages */}
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
