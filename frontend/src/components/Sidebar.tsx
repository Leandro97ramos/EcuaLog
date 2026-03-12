import { NavLink } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

interface Props {
  visible: boolean
}

const menuItems = [
  { label: 'Dashboard', icon: 'pi pi-home', path: '/dashboard' },
  { label: 'Maestros', icon: 'pi pi-database', path: '/maestros' },
  {
    label: 'Configuración',
    icon: 'pi pi-cog',
    path: '/configuracion',
    adminOnly: false,
  },
  {
    label: 'Documentos',
    icon: 'pi pi-file',
    path: '/documentos',
  },
  {
    label: 'Usuarios',
    icon: 'pi pi-users',
    path: '/admin/usuarios',
    adminOnly: true,
  },
  {
    label: 'Auditoría',
    icon: 'pi pi-history',
    path: '/admin/auditoria',
    adminOnly: true,
  },
]

function Sidebar({ visible }: Props) {
  const user = useAuthStore((state) => state.user)
  const isAdmin = user?.roles?.includes('ADMIN')

  if (!visible) return null

  return (
    <aside
      style={{
        width: '240px',
        minHeight: 'calc(100vh - 60px)',
        background: 'var(--surface-card)',
        borderRight: '1px solid var(--surface-border)',
        padding: '1rem 0',
        flexShrink: 0,
      }}
    >
      {menuItems
        .filter((item) => !item.adminOnly || isAdmin)
        .map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1.25rem',
              textDecoration: 'none',
              color: isActive ? 'var(--primary-color)' : 'var(--text-color)',
              background: isActive ? 'var(--primary-50)' : 'transparent',
              borderLeft: isActive ? '3px solid var(--primary-color)' : '3px solid transparent',
              fontWeight: isActive ? 600 : 400,
              fontSize: '0.9rem',
              transition: 'all 0.15s',
            })}
          >
            <i className={item.icon} />
            {item.label}
          </NavLink>
        ))}
    </aside>
  )
}

export default Sidebar
