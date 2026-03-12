import { useAuthStore } from '@/store/authStore'
import { FileText, Database, Settings, Users } from 'lucide-react'

const statCards = [
  { label: 'Documentos', value: '—', icon: FileText, color: 'bg-blue-50 text-blue-600' },
  { label: 'Maestros', value: '—', icon: Database, color: 'bg-green-50 text-green-600' },
  { label: 'Configuraciones', value: '—', icon: Settings, color: 'bg-amber-50 text-amber-600' },
  { label: 'Usuarios', value: '—', icon: Users, color: 'bg-purple-50 text-purple-600' },
]

const systemStatus = [
  { label: 'Backend API', status: 'Online', ok: true },
  { label: 'Base de datos', status: 'Online', ok: true },
  { label: 'Migraciones Flyway', status: 'V1 aplicada', ok: true },
  { label: 'JWT Auth', status: 'Activo', ok: true },
]

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Bienvenido, {user?.fullName ?? user?.username} 👋
        </h2>
        <p className="text-muted-foreground mt-1 text-sm">Sistema de gestión logística ECUALOG</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {user?.roles?.map((r) => (
          <span
            key={r}
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              r === 'ADMIN'
                ? 'bg-red-100 text-red-700'
                : r === 'OPERATOR'
                ? 'bg-blue-100 text-blue-700'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            {r}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="bg-card border rounded-xl p-5 flex items-center justify-between shadow-sm"
          >
            <div>
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="text-3xl font-bold text-foreground mt-1">{value}</p>
            </div>
            <div className={`p-3 rounded-xl ${color}`}>
              <Icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-card border rounded-xl p-5 shadow-sm">
          <h3 className="font-semibold text-foreground mb-4">Actividad reciente</h3>
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
            <FileText className="w-10 h-10 mb-3 opacity-30" />
            <p className="text-sm">No hay actividad reciente</p>
          </div>
        </div>

        <div className="bg-card border rounded-xl p-5 shadow-sm">
          <h3 className="font-semibold text-foreground mb-4">Estado del sistema</h3>
          <div className="space-y-3">
            {systemStatus.map(({ label, status, ok }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{label}</span>
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1 ${
                    ok ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${ok ? 'bg-green-500' : 'bg-red-500'}`} />
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-card border rounded-xl p-5 shadow-sm">
        <h3 className="font-semibold text-foreground mb-4">Roadmap del proyecto</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { fase: 'Fase 1', desc: 'Auth JWT + Roles + Usuarios', done: true },
            { fase: 'Fase 2', desc: 'Motor de formularios dinámicos', done: false },
            { fase: 'Fase 3', desc: 'Documentos transaccionales', done: false },
            { fase: 'Fase 4', desc: 'Multi-tenancy', done: false },
          ].map(({ fase, desc, done }) => (
            <div
              key={fase}
              className={`rounded-lg p-3 border text-sm ${
                done
                  ? 'bg-green-50 border-green-200 text-green-800'
                  : 'bg-muted/40 border-border text-muted-foreground'
              }`}
            >
              <p className="font-semibold">{fase} {done ? '✅' : '🔲'}</p>
              <p className="mt-0.5 text-xs">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
