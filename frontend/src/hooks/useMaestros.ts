import { useEffect, useState, useCallback } from 'react'
import masterService, { type MasterType, type MasterValue, type CreateValueRequest } from '@/services/masterService'

export function useMasterTypes() {
  const [types, setTypes] = useState<MasterType[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetch = useCallback(async () => {
    setLoading(true)
    try {
      const data = await masterService.getTypes()
      setTypes(data)
    } catch {
      setError('Error al cargar tipos maestros')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetch() }, [fetch])

  return { types, loading, error, refetch: fetch }
}

export function useMasterValues(typeId?: number) {
  const [values, setValues] = useState<MasterValue[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetch = useCallback(async () => {
    if (!typeId) { setValues([]); return }
    setLoading(true)
    try {
      const data = await masterService.getValuesByTypeId(typeId)
      setValues(data)
    } catch {
      setError('Error al cargar valores maestros')
    } finally {
      setLoading(false)
    }
  }, [typeId])

  useEffect(() => { fetch() }, [fetch])

  return { values, loading, error, refetch: fetch }
}

export function useCreateMasterValue() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createValue = async (typeId: number, data: CreateValueRequest) => {
    setLoading(true)
    setError(null)
    try {
      return await masterService.createValue(typeId, data)
    } catch {
      setError('Error al crear valor maestro')
    } finally {
      setLoading(false)
    }
  }

  return { createValue, loading, error }
}
