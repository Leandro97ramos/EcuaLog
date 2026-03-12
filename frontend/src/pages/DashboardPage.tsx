import { Card } from 'primereact/card'
import { Tag } from 'primereact/tag'
import { useAuthStore } from '@/store/authStore'

const statCards = [
  { label: 'Documentos', value: '—', icon: 'pi pi-file', color: '#6366f1' },
  { label: 'Maestros', value: '—', icon: 'pi pi-database', color: '#22c55e' },
  { label: 'Configuraciones', value: '—', icon: 'pi pi-cog', color: '#f59e0b' },
  { label: 'Usuarios', value: '—', icon: 'pi pi-users', color: '#3b82f6' },
]

function DashboardPage() {
  const user = useAuthStore((state) => state.user)

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-900 m-0">
          Bienvenido, {user?.fullName ?? user?.username} 👋
        </h2>
        <p className="text-600 mt-1">
          Sistema de gestión logística ECUALOG
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-5">
        {user?.roles?.map((r) => (
          <Tag key={r} value={r} severity={r === 'ADMIN' ? 'danger' : 'info'} />
        ))}
      </div>

      <div className="grid">
        {statCards.map((card) => (
          <div key={card.label} className="col-12 md:col-6 lg:col-3">
            <Card className="shadow-2 border-round-xl">
              <div className="flex align-items-center justify-content-between">
                <div>
                  <p className="text-500 text-sm m-0 mb-1">{card.label}</p>
                  <span className="text-3xl font-bold text-900">{card.value}</span>
                </div>
                <div
                  className="flex align-items-center justify-content-center border-round-lg"
                  style={{
                    width: '3.5rem',
                    height: '3.5rem',
                    background: card.color + '20',
                  }}
                >
                  <i className={card.icon} style={{ fontSize: '1.75rem', color: card.color }} />
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>

      <div className="grid mt-3">
        <div className="col-12 lg:col-8">
          <Card title="Actividad reciente" className="shadow-2">
            <div className="flex align-items-center justify-content-center py-5">
              <div className="text-center">
                <i className="pi pi-inbox text-4xl text-300 mb-3" />
                <p className="text-500">No hay actividad reciente</p>
              </div>
            </div>
          </Card>
        </div>
        <div className="col-12 lg:col-4">
          <Card title="Estado del sistema" className="shadow-2">
            <div className="flex flex-column gap-3">
              <div className="flex align-items-center justify-content-between">
                <span className="text-700">Backend API</span>
                <Tag value="Online" severity="success" icon="pi pi-check-circle" />
              </div>
              <div className="flex align-items-center justify-content-between">
                <span className="text-700">Base de datos</span>
                <Tag value="Online" severity="success" icon="pi pi-check-circle" />
              </div>
              <div className="flex align-items-center justify-content-between">
                <span className="text-700">Migraciones</span>
                <Tag value="OK" severity="success" icon="pi pi-check-circle" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
