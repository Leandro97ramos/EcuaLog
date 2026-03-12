import { Card } from 'primereact/card'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { Tag } from 'primereact/tag'
import { useUsers } from '@/hooks/useUsers'

function UsersPage() {
  const { users, loading } = useUsers()

  const roleTemplate = (row: { roles?: string[] }) => (
    <div className="flex gap-1 flex-wrap">
      {row.roles?.map((r) => (
        <Tag key={r} value={r} severity={r === 'ADMIN' ? 'danger' : 'info'} />
      ))}
    </div>
  )

  const statusTemplate = (row: { isActive: boolean }) => (
    <Tag
      value={row.isActive ? 'Activo' : 'Inactivo'}
      severity={row.isActive ? 'success' : 'danger'}
    />
  )

  return (
    <div>
      <div className="flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-900 m-0">Gestión de Usuarios</h2>
          <p className="text-600 mt-1">Administra los usuarios del sistema</p>
        </div>
        <Button label="Nuevo usuario" icon="pi pi-user-plus" size="small" />
      </div>

      <Card className="shadow-2">
        <DataTable
          value={users}
          loading={loading}
          emptyMessage="No hay usuarios registrados"
          paginator
          rows={10}
          stripedRows
          size="small"
          filterDisplay="menu"
          globalFilterFields={['username', 'email', 'fullName']}
        >
          <Column field="id" header="ID" sortable style={{ width: '70px' }} />
          <Column field="username" header="Usuario" sortable />
          <Column field="email" header="Email" sortable />
          <Column field="fullName" header="Nombre completo" />
          <Column body={roleTemplate} header="Roles" />
          <Column body={statusTemplate} header="Estado" />
          <Column field="createdAt" header="Creado" />
          <Column
            header="Acciones"
            body={() => (
              <div className="flex gap-1">
                <Button icon="pi pi-pencil" text rounded size="small" severity="info" />
                <Button icon="pi pi-trash" text rounded size="small" severity="danger" />
              </div>
            )}
          />
        </DataTable>
      </Card>
    </div>
  )
}

export default UsersPage
