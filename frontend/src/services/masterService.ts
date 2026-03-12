import apiClient from './api'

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

export interface CreateValueRequest {
  code?: string
  value: string
  extraData?: string
}

const masterService = {
  getTypes: async (): Promise<MasterType[]> => {
    const res = await apiClient.get<MasterType[]>('/maestros/tipos')
    return res.data
  },

  getValuesByTypeId: async (typeId: number): Promise<MasterValue[]> => {
    const res = await apiClient.get<MasterValue[]>(`/maestros/tipos/${typeId}/valores`)
    return res.data
  },

  getValuesByCode: async (code: string): Promise<MasterValue[]> => {
    const res = await apiClient.get<MasterValue[]>(`/maestros/tipos/codigo/${code}/valores`)
    return res.data
  },

  createValue: async (typeId: number, data: CreateValueRequest): Promise<MasterValue> => {
    const res = await apiClient.post<MasterValue>(`/maestros/tipos/${typeId}/valores`, data)
    return res.data
  },

  deleteValue: async (valueId: number): Promise<void> => {
    await apiClient.delete(`/maestros/valores/${valueId}`)
  },
}

export default masterService
