import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import UploadResume from "../pages/UploadResume";
import ResumeAnalysis from "../pages/ResumeAnalysis";
import ResumeHistory from "../pages/ResumeHistory";
import Profile from "../pages/Profile";
import Settings from "../pages/Settings";


const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
    path="/settings"
    element={
        <ProtectedRoute>
            <Settings />
        </ProtectedRoute>
    }
/>
        <Route
    path="/profile"
    element={
        <ProtectedRoute>
            <Profile />
        </ProtectedRoute>
    }
/>
        <Route
    path="/upload"
    element={
        <ProtectedRoute>
            <UploadResume />
        </ProtectedRoute>
    }
/>
<Route
    path="/analysis/:id"
    element={
        <ProtectedRoute>
            <ResumeAnalysis />
        </ProtectedRoute>
    }
/>
<Route
    path="/history"
    element={
        <ProtectedRoute>
            <ResumeHistory />
        </ProtectedRoute>
    }
/>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;