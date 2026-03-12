import { Routes, Route, Navigate } from 'react-router-dom'
import { PrimeReactProvider } from 'primereact/api'
import LoginPage from '@/pages/LoginPage'
import RegisterPage from '@/pages/RegisterPage'
import DashboardPage from '@/pages/DashboardPage'
import MaestrosPage from '@/pages/MaestrosPage'
import UsersPage from '@/pages/admin/UsersPage'
import ProtectedRoute from '@/components/ProtectedRoute'
import Layout from '@/components/Layout'

function App() {
  return (
    <PrimeReactProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="maestros" element={<MaestrosPage />} />
          <Route path="admin/usuarios" element={<UsersPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </PrimeReactProvider>
  )
}

export default App
