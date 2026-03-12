import apiClient from './api'

export interface UserResponse {
  id: number
  username: string
  email: string
  fullName?: string
  status: string
  isActive: boolean
  roles: string[]
  createdAt?: string
}

const userService = {
  getCurrentUser: async (): Promise<UserResponse> => {
    const res = await apiClient.get<UserResponse>('/users/me')
    return res.data
  },

  getAllUsers: async (): Promise<UserResponse[]> => {
    const res = await apiClient.get<UserResponse[]>('/users')
    return res.data
  },

  getUserById: async (id: number): Promise<UserResponse> => {
    const res = await apiClient.get<UserResponse>(`/users/${id}`)
    return res.data
  },

  assignRole: async (userId: number, roleName: string): Promise<UserResponse> => {
    const res = await apiClient.post<UserResponse>(`/users/${userId}/roles`, { roleName })
    return res.data
  },

  deleteUser: async (id: number): Promise<void> => {
    await apiClient.delete(`/users/${id}`)
  },
}

export default userService
