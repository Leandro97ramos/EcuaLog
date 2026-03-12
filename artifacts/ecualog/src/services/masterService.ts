import apiClient from '@/lib/api'

export interface MasterType {
  id: number
  code: string
  name: string
  description?: string
  isActive: boolean
}

export interface MasterValue {
  id: number
  masterTypeId: number
  code?: string
  value: string
  extraData?: string
  isActive: boolean
}

export const getMasterTypes = async (): Promise<MasterType[]> => {
  const res = await apiClient.get<MasterType[]>('/maestros/tipos')
  return res.data
}

export const getMasterValues = async (typeId: number): Promise<MasterValue[]> => {
  const res = await apiClient.get<MasterValue[]>(`/maestros/tipos/${typeId}/valores`)
  return res.data
}

export const createMasterValue = async (
  typeId: number,
  data: { code?: string; value: string; extraData?: string }
): Promise<MasterValue> => {
  const res = await apiClient.post<MasterValue>(`/maestros/tipos/${typeId}/valores`, data)
  return res.data
}
