import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { useAuthStore } from '@/store/authStore'
import {
  Package, LayoutDashboard, Database, FileText, Settings,
  Users, ScrollText, Menu, LogOut, ChevronRight
} from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/maestros', label: 'Maestros', icon: Database },
  { href: '/documentos', label: 'Documentos', icon: FileText },
  { href: '/configuracion', label: 'Configuración', icon: Settings },
]

const adminItems = [
  { href: '/admin/usuarios', label: 'Usuarios', icon: Users },
  { href: '/admin/auditoria', label: 'Auditoría', icon: ScrollText },
]

interface Props {
  children: React.ReactNode
}

export default function Layout({ children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const [location, navigate] = useLocation()
  const isAdmin = user?.roles?.includes('ADMIN')

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-background">
      <aside
        className={`${
          sidebarOpen ? 'w-60' : 'w-16'
        } transition-all duration-200 bg-sidebar border-r border-sidebar-border flex flex-col flex-shrink-0`}
      >
        <div className="flex items-center gap-3 px-4 py-4 border-b border-sidebar-border">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Package className="w-4 h-4 text-white" />
          </div>
          {sidebarOpen && (
            <span className="font-bold text-foreground text-lg tracking-tight">ECUALOG</span>
          )}
        </div>

        <nav className="flex-1 py-3 overflow-y-auto">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = location === href || location.startsWith(href + '/')
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-sm font-medium transition ${
                  active
                    ? 'bg-primary/10 text-primary'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {sidebarOpen && <span>{label}</span>}
              </Link>
            )
          })}

          {isAdmin && (
            <>
              {sidebarOpen && (
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3 mt-2">
                  Administración
                </p>
              )}
              {!sidebarOpen && <div className="border-t border-sidebar-border mx-4 my-2" />}
              {adminItems.map(({ href, label, icon: Icon }) => {
                const active = location === href
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-sm font-medium transition ${
                      active
                        ? 'bg-primary/10 text-primary'
                        : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    {sidebarOpen && <span>{label}</span>}
                  </Link>
                )
              })}
            </>
          )}
        </nav>

        <div className="border-t border-sidebar-border p-3">
          {sidebarOpen ? (
            <div className="flex items-center gap-3 px-2 py-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-primary text-sm font-bold">
                  {user?.username?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{user?.username}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.roles?.[0]}</p>
              </div>
              <button onClick={handleLogout} title="Cerrar sesión" className="text-muted-foreground hover:text-destructive transition">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogout}
              className="flex items-center justify-center w-full p-2 text-muted-foreground hover:text-destructive transition rounded-lg hover:bg-sidebar-accent"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b bg-card flex items-center justify-between px-4 flex-shrink-0">
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="text-muted-foreground hover:text-foreground p-1.5 rounded-lg hover:bg-muted transition"
          >
            {sidebarOpen ? <Menu className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden md:block">
              {user?.fullName ?? user?.username}
            </span>
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-primary text-sm font-bold">
                {user?.username?.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
