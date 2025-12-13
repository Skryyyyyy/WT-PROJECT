import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Repositories from "./pages/Repositories";
import RepositoryDetail from "./pages/RepositoryDetail";
import Workflows from "./pages/Workflows";
import WorkflowBuilder from "./pages/WorkflowBuilder";
import Commits from "./pages/Commits";
import GitPush from "./pages/GitPush";
import Logs from "./pages/Logs";
import History from "./pages/History";
import Settings from "./pages/Settings";
import Admin from "./pages/Admin";
import Documentation from "./pages/Documentation";
import Integrations from "./pages/Integrations";

// Components
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/repositories"
            element={
              <PrivateRoute>
                <Repositories />
              </PrivateRoute>
            }
          />
          <Route
            path="/repositories/:id"
            element={
              <PrivateRoute>
                <RepositoryDetail />
              </PrivateRoute>
            }
          />
          <Route
            path="/workflows"
            element={
              <PrivateRoute>
                <Workflows />
              </PrivateRoute>
            }
          />
          <Route
            path="/workflow-builder"
            element={
              <PrivateRoute>
                <WorkflowBuilder />
              </PrivateRoute>
            }
          />
          <Route
            path="/commits"
            element={
              <PrivateRoute>
                <Commits />
              </PrivateRoute>
            }
          />
          <Route
            path="/git-push"
            element={
              <PrivateRoute>
                <GitPush />
              </PrivateRoute>
            }
          />
          <Route
            path="/logs"
            element={
              <PrivateRoute>
                <Logs />
              </PrivateRoute>
            }
          />
          <Route
            path="/history"
            element={
              <PrivateRoute>
                <History />
              </PrivateRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <PrivateRoute>
                <Settings />
              </PrivateRoute>
            }
          />
          <Route
            path="/integrations"
            element={
              <PrivateRoute>
                <Integrations />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <PrivateRoute>
                <Admin />
              </PrivateRoute>
            }
          />
          <Route
            path="/documentation"
            element={
              <PrivateRoute>
                <Documentation />
              </PrivateRoute>
            }
          />

          {/* Default Route */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
