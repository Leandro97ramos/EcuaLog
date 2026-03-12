import apiClient from './api'

export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  username: string
  email: string
  password: string
  fullName?: string
}

export interface TokenResponse {
  token: string
  type: string
}

export interface UserResponse {
  id: number
  username: string
  email: string
  fullName?: string
  status: string
  roles: string[]
}

const authService = {
  login: async (data: LoginRequest): Promise<TokenResponse> => {
    const res = await apiClient.post<TokenResponse>('/auth/login', data)
    return res.data
  },

  register: async (data: RegisterRequest): Promise<UserResponse> => {
    const res = await apiClient.post<UserResponse>('/auth/register', data)
    return res.data
  },
}

export default authService
