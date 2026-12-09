
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import CreateTask from './pages/CreateTask'
import ViewTask from './pages/ViewTask'
import EditTask from './pages/EditTask'

function AppRoutes() {
  const isLoggedIn = Boolean(localStorage.getItem('access_token'))

  return (
    <Routes>
      <Route
        path="/login"
        element={isLoggedIn ? <Navigate to="/" replace /> : <Login />}
      />

      <Route
        path="/register"
        element={isLoggedIn ? <Navigate to="/" replace /> : <Register />}
      />

      <Route
        path="/"
        element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" replace />}
      />

      <Route
        path="/tasks/new"
        element={isLoggedIn ? <CreateTask /> : <Navigate to="/login" replace />}
      />

      <Route
        path="/tasks/:id"
        element={isLoggedIn ? <ViewTask /> : <Navigate to="/login" replace />}
      />

      <Route
        path="/tasks/:id/edit"
        element={isLoggedIn ? <EditTask /> : <Navigate to="/login" replace />}
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
