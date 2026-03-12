import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import authService, { type LoginRequest, type RegisterRequest } from '@/services/authService'
import userService from '@/services/userService'

export function useLogin() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { setToken, setUser } = useAuthStore()
  const navigate = useNavigate()

  const login = async (data: LoginRequest) => {
    setLoading(true)
    setError(null)
    try {
      const tokenResponse = await authService.login(data)
      setToken(tokenResponse.token)
      const user = await userService.getCurrentUser()
      setUser(user)
      navigate('/dashboard')
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Credenciales inválidas'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return { login, loading, error }
}

export function useRegister() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const register = async (data: RegisterRequest) => {
    setLoading(true)
    setError(null)
    try {
      await authService.register(data)
      navigate('/login')
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Error al registrar usuario'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return { register, loading, error }
}

export function useLogout() {
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()
  const handleLogout = () => {
    logout()
    navigate('/login')
  }
  return { logout: handleLogout }
}
