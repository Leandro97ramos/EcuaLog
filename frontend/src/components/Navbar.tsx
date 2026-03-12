import { Menubar } from 'primereact/menubar'
import { Button } from 'primereact/button'
import { Avatar } from 'primereact/avatar'
import { useAuthStore } from '@/store/authStore'
import { useLogout } from '@/hooks/useAuth'
import type { MenuItem } from 'primereact/menuitem'

function Navbar() {
  const user = useAuthStore((state) => state.user)
  const { logout } = useLogout()

  const items: MenuItem[] = [
    {
      label: 'Dashboard',
      icon: 'pi pi-home',
      url: '/dashboard',
    },
  ]

  const end = (
    <div className="flex align-items-center gap-3">
      {user && (
        <div className="flex align-items-center gap-2">
          <Avatar
            label={user.username.charAt(0).toUpperCase()}
            shape="circle"
            style={{ backgroundColor: 'var(--primary-color)', color: '#fff' }}
          />
          <span className="font-semibold">{user.username}</span>
        </div>
      )}
      <Button
        label="Logout"
        icon="pi pi-sign-out"
        outlined
        size="small"
        onClick={logout}
      />
    </div>
  )

  const start = (
    <span className="text-xl font-bold text-primary mr-4">
      <i className="pi pi-box mr-2" />
      ICUBE
    </span>
  )

  return <Menubar model={items} start={start} end={end} />
}

export default Navbar
