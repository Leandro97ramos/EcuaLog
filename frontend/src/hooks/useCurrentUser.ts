import { useEffect, useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import userService from '@/services/userService'
import type { UserResponse } from '@/services/authService'

export function useCurrentUser() {
  const { user: storedUser, setUser, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [user, setLocalUser] = useState<UserResponse | null>(storedUser)

  useEffect(() => {
    if (!isAuthenticated) return

    setLoading(true)
    userService
      .getCurrentUser()
      .then((u) => {
        setUser(u)
        setLocalUser(u)
      })
      .catch(() => {
        setError('Could not load user profile')
      })
      .finally(() => setLoading(false))
  }, [isAuthenticated])

  return { user, loading, error }
}
