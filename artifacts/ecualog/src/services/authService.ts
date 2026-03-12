import apiClient from '@/lib/api'
import type { UserInfo } from '@/store/authStore'

export const login = async (username: string, password: string): Promise<string> => {
  const res = await apiClient.post<{ token: string }>('/auth/login', { username, password })
  return res.data.token
}

export const register = async (data: {
  username: string
  email: string
  password: string
  fullName?: string
}): Promise<UserInfo> => {
  const res = await apiClient.post<UserInfo>('/auth/register', data)
  return res.data
}

export const getCurrentUser = async (): Promise<UserInfo> => {
  const res = await apiClient.get<UserInfo>('/users/me')
  return res.data
}
