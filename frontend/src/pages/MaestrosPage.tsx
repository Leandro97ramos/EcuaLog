import { useState } from 'react'
import { Card } from 'primereact/card'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { Tag } from 'primereact/tag'
import { Dialog } from 'primereact/dialog'
import { InputText } from 'primereact/inputtext'
import { useMasterTypes, useMasterValues, useCreateMasterValue } from '@/hooks/useMaestros'
import type { MasterType } from '@/services/masterService'

function MaestrosPage() {
  const { types, loading: typesLoading } = useMasterTypes()
  const [selectedType, setSelectedType] = useState<MasterType | null>(null)
  const { values, loading: valuesLoading, refetch } = useMasterValues(selectedType?.id)
  const { createValue, loading: creating } = useCreateMasterValue()
  const [dialogVisible, setDialogVisible] = useState(false)
  const [newValue, setNewValue] = useState({ code: '', value: '', extraData: '' })

  const handleCreateValue = async () => {
    if (!selectedType || !newValue.value) return
    await createValue(selectedType.id, newValue)
    setDialogVisible(false)
    setNewValue({ code: '', value: '', extraData: '' })
    refetch()
  }

  const activeTemplate = (row: { isActive: boolean }) => (
    <Tag value={row.isActive ? 'Activo' : 'Inactivo'} severity={row.isActive ? 'success' : 'danger'} />
  )

  return (
    <div>
      <div className="flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-900 m-0">Datos Maestros</h2>
          <p className="text-600 mt-1">Catálogos centralizados del sistema</p>
        </div>
      </div>

      <div className="grid">
        <div className="col-12 lg:col-4">
          <Card title="Tipos de Maestros" className="shadow-2">
            <DataTable
              value={types}
              loading={typesLoading}
              selectionMode="single"
              selection={selectedType}
              onSelectionChange={(e) => setSelectedType(e.value as MasterType)}
              dataKey="id"
              emptyMessage="No hay tipos registrados"
              size="small"
            >
              <Column field="code" header="Código" />
              <Column field="name" header="Nombre" />
              <Column body={activeTemplate} header="Estado" />
            </DataTable>
          </Card>
        </div>

        <div className="col-12 lg:col-8">
          <Card
            title={selectedType ? `Valores: ${selectedType.name}` : 'Selecciona un tipo'}
            className="shadow-2"
          >
            {selectedType ? (
              <>
                <div className="flex justify-content-end mb-3">
                  <Button
                    label="Agregar valor"
                    icon="pi pi-plus"
                    size="small"
                    onClick={() => setDialogVisible(true)}
                  />
                </div>
                <DataTable
                  value={values}
                  loading={valuesLoading}
                  emptyMessage="No hay valores registrados"
                  size="small"
                >
                  <Column field="code" header="Código" />
                  <Column field="value" header="Valor" />
                  <Column field="extraData" header="Datos Extra" />
                  <Column body={activeTemplate} header="Estado" />
                </DataTable>
              </>
            ) : (
              <div className="flex align-items-center justify-content-center py-6">
                <div className="text-center">
                  <i className="pi pi-arrow-left text-3xl text-300 mb-3" />
                  <p className="text-500">Selecciona un tipo maestro para ver sus valores</p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>

      <Dialog
        header="Agregar Valor Maestro"
        visible={dialogVisible}
        style={{ width: '400px' }}
        onHide={() => setDialogVisible(false)}
        footer={
          <div className="flex gap-2 justify-content-end">
            <Button label="Cancelar" outlined onClick={() => setDialogVisible(false)} />
            <Button label="Guardar" icon="pi pi-check" loading={creating} onClick={handleCreateValue} />
          </div>
        }
      >
        <div className="flex flex-column gap-3 mt-2">
          <div className="flex flex-column gap-1">
            <label className="font-medium">Código</label>
            <InputText
              value={newValue.code}
              onChange={(e) => setNewValue({ ...newValue, code: e.target.value })}
              placeholder="Ej: MAERSK"
            />
          </div>
          <div className="flex flex-column gap-1">
            <label className="font-medium">Valor *</label>
            <InputText
              value={newValue.value}
              onChange={(e) => setNewValue({ ...newValue, value: e.target.value })}
              placeholder="Ej: Maersk Line"
            />
          </div>
          <div className="flex flex-column gap-1">
            <label className="font-medium">Datos extra (JSON)</label>
            <InputText
              value={newValue.extraData}
              onChange={(e) => setNewValue({ ...newValue, extraData: e.target.value })}
              placeholder='{"ruc": "12345678"}'
            />
          </div>
        </div>
      </Dialog>
    </div>
  )
}

export default MaestrosPage
