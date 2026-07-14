/**
 * Root App component
 * Handles routing for all pages and wraps with Layout
 */
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Layout from "./components/Layout/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import LogInteraction from "./pages/LogInteraction";
import InteractionDetail from "./pages/InteractionDetail";
import HCPList from "./pages/HCPList";
import ProtectedRoute from "./components/common/ProtectedRoute";

function App() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <Routes>
      {/* Public route */}
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/" replace /> : <Login />}
      />

      {/* Protected routes wrapped in Layout */}
      <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/log-interaction" element={<LogInteraction />} />
          <Route path="/interactions/:id" element={<InteractionDetail />} />
          <Route path="/hcps" element={<HCPList />} />
        </Route>
      </Route>

      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
