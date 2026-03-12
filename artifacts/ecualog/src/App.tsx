import { Switch, Route, Router as WouterRouter, Redirect } from 'wouter'
import { useAuthStore } from '@/store/authStore'
import LoginPage from '@/pages/LoginPage'
import RegisterPage from '@/pages/RegisterPage'
import DashboardPage from '@/pages/DashboardPage'
import MaestrosPage from '@/pages/MaestrosPage'
import UsersPage from '@/pages/UsersPage'
import Layout from '@/components/Layout'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  if (!isAuthenticated) return <Redirect to="/login" />
  return <Layout>{children}</Layout>
}

function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-muted-foreground">
      <div className="text-5xl mb-4">🚧</div>
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm">Esta sección está en desarrollo — Fase 2</p>
    </div>
  )
}

function Router() {
  return (
    <Switch>
      <Route path="/login" component={LoginPage} />
      <Route path="/register" component={RegisterPage} />

      <Route path="/dashboard">
        <ProtectedRoute><DashboardPage /></ProtectedRoute>
      </Route>
      <Route path="/maestros">
        <ProtectedRoute><MaestrosPage /></ProtectedRoute>
      </Route>
      <Route path="/documentos">
        <ProtectedRoute><ComingSoon title="Documentos Transaccionales" /></ProtectedRoute>
      </Route>
      <Route path="/configuracion">
        <ProtectedRoute><ComingSoon title="Configuración de Formularios" /></ProtectedRoute>
      </Route>
      <Route path="/admin/usuarios">
        <ProtectedRoute><UsersPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/auditoria">
        <ProtectedRoute><ComingSoon title="Auditoría del Sistema" /></ProtectedRoute>
      </Route>

      <Route path="/">
        <Redirect to="/dashboard" />
      </Route>
      <Route>
        <Redirect to="/dashboard" />
      </Route>
    </Switch>
  )
}

export default function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Router />
    </WouterRouter>
  )
}
