import { Button } from 'primereact/button'
import { Avatar } from 'primereact/avatar'
import { useAuthStore } from '@/store/authStore'
import { useLogout } from '@/hooks/useAuth'

interface Props {
  onToggleSidebar?: () => void
}

function Navbar({ onToggleSidebar }: Props) {
  const user = useAuthStore((state) => state.user)
  const { logout } = useLogout()

  return (
    <header
      className="flex align-items-center justify-content-between px-4"
      style={{
        height: '60px',
        background: 'var(--primary-color)',
        color: '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <div className="flex align-items-center gap-3">
        {onToggleSidebar && (
          <Button
            icon="pi pi-bars"
            text
            style={{ color: '#fff' }}
            onClick={onToggleSidebar}
          />
        )}
        <span className="text-xl font-bold flex align-items-center gap-2">
          <i className="pi pi-box" />
          ECUALOG
        </span>
      </div>

      <div className="flex align-items-center gap-3">
        {user && (
          <div className="flex align-items-center gap-2">
            <Avatar
              label={user.username.charAt(0).toUpperCase()}
              shape="circle"
              style={{ backgroundColor: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 'bold' }}
              size="normal"
            />
            <div className="hidden md:flex flex-column">
              <span className="font-semibold text-sm" style={{ color: '#fff' }}>{user.username}</span>
              <span className="text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>
                {user.roles?.[0] ?? 'Usuario'}
              </span>
            </div>
          </div>
        )}
        <Button
          icon="pi pi-sign-out"
          text
          tooltip="Cerrar sesión"
          tooltipOptions={{ position: 'bottom' }}
          style={{ color: '#fff' }}
          onClick={logout}
        />
      </div>
    </header>
  )
}

export default Navbar
