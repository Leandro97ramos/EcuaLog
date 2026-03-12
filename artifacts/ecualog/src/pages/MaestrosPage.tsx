import { useState, useEffect } from 'react'
import { Plus, ChevronRight, Loader2, X } from 'lucide-react'
import { getMasterTypes, getMasterValues, createMasterValue } from '@/services/masterService'
import type { MasterType, MasterValue } from '@/services/masterService'

export default function MaestrosPage() {
  const [types, setTypes] = useState<MasterType[]>([])
  const [selectedType, setSelectedType] = useState<MasterType | null>(null)
  const [values, setValues] = useState<MasterValue[]>([])
  const [loadingTypes, setLoadingTypes] = useState(false)
  const [loadingValues, setLoadingValues] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [newValue, setNewValue] = useState({ code: '', value: '', extraData: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoadingTypes(true)
    getMasterTypes()
      .then(setTypes)
      .catch(() => setError('No se pudo conectar con el backend'))
      .finally(() => setLoadingTypes(false))
  }, [])

  useEffect(() => {
    if (!selectedType) { setValues([]); return }
    setLoadingValues(true)
    getMasterValues(selectedType.id)
      .then(setValues)
      .catch(() => {})
      .finally(() => setLoadingValues(false))
  }, [selectedType])

  const handleCreate = async () => {
    if (!selectedType || !newValue.value) return
    setSaving(true)
    try {
      const v = await createMasterValue(selectedType.id, newValue)
      setValues((prev) => [...prev, v])
      setShowModal(false)
      setNewValue({ code: '', value: '', extraData: '' })
    } catch {
      setError('Error al crear el valor')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Datos Maestros</h2>
        <p className="text-muted-foreground text-sm mt-1">Catálogos centralizados del sistema</p>
      </div>

      {error && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 text-sm rounded-lg px-4 py-3">
          ⚠️ {error} — Asegúrate que el backend Spring Boot esté corriendo en el puerto 8080.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2 bg-card border rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b">
            <h3 className="font-semibold text-foreground">Tipos de Maestros</h3>
          </div>
          <div className="divide-y">
            {loadingTypes ? (
              <div className="flex items-center justify-center py-10">
                <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
              </div>
            ) : types.length === 0 ? (
              <div className="text-center py-10 text-sm text-muted-foreground px-4">
                {error ? 'Backend no disponible' : 'No hay tipos registrados'}
              </div>
            ) : (
              types.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedType(t)}
                  className={`w-full text-left px-5 py-3.5 flex items-center justify-between hover:bg-muted/50 transition ${
                    selectedType?.id === t.id ? 'bg-primary/5 border-l-2 border-primary' : ''
                  }`}
                >
                  <div>
                    <p className={`text-sm font-medium ${selectedType?.id === t.id ? 'text-primary' : 'text-foreground'}`}>
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.code}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </button>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-3 bg-card border rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <h3 className="font-semibold text-foreground">
              {selectedType ? `Valores: ${selectedType.name}` : 'Selecciona un tipo'}
            </h3>
            {selectedType && (
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-1.5 bg-primary text-primary-foreground text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-primary/90 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                Agregar valor
              </button>
            )}
          </div>
          <div>
            {!selectedType ? (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <ChevronRight className="w-8 h-8 mb-2 opacity-30" />
                <p className="text-sm">Selecciona un tipo para ver sus valores</p>
              </div>
            ) : loadingValues ? (
              <div className="flex items-center justify-center py-10">
                <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
              </div>
            ) : values.length === 0 ? (
              <div className="text-center py-10 text-sm text-muted-foreground">Sin valores registrados</div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-muted/40">
                  <tr>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Código</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Valor</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Extra</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {values.map((v) => (
                    <tr key={v.id} className="hover:bg-muted/30 transition">
                      <td className="px-5 py-3 text-muted-foreground font-mono text-xs">{v.code ?? '—'}</td>
                      <td className="px-5 py-3 text-foreground font-medium">{v.value}</td>
                      <td className="px-5 py-3 text-muted-foreground text-xs font-mono">{v.extraData ?? '—'}</td>
                      <td className="px-5 py-3">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          v.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                        }`}>
                          {v.isActive ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-card border rounded-2xl shadow-xl w-full max-w-md p-6 mx-4">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-foreground">Agregar valor maestro</h3>
              <button onClick={() => setShowModal(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Código', key: 'code', placeholder: 'Ej: MAERSK' },
                { label: 'Valor *', key: 'value', placeholder: 'Ej: Maersk Line' },
                { label: 'Datos extra (JSON)', key: 'extraData', placeholder: '{"ruc": "12345678"}' },
              ].map(({ label, key, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
                  <input
                    type="text"
                    value={newValue[key as keyof typeof newValue]}
                    onChange={(e) => setNewValue((p) => ({ ...p, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring transition"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 rounded-lg border text-sm font-medium hover:bg-muted/50 transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleCreate}
                disabled={saving || !newValue.value}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition disabled:opacity-60"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
