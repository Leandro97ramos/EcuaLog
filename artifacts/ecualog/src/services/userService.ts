import apiClient from '@/lib/api'
import type { UserInfo } from '@/store/authStore'

export const getAllUsers = async (): Promise<UserInfo[]> => {
  const res = await apiClient.get<UserInfo[]>('/users')
  return res.data
}
