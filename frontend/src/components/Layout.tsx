import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import { useState } from 'react'

function Layout() {
  const [sidebarVisible, setSidebarVisible] = useState(true)

  return (
    <div className="flex flex-column" style={{ minHeight: '100vh' }}>
      <Navbar onToggleSidebar={() => setSidebarVisible((v) => !v)} />
      <div className="flex flex-1">
        <Sidebar visible={sidebarVisible} />
        <main
          className="flex-1 p-4 surface-ground"
          style={{ minHeight: 'calc(100vh - 60px)', overflowY: 'auto' }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
