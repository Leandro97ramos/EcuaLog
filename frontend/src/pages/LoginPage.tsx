import { useRef } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Card } from 'primereact/card'
import { InputText } from 'primereact/inputtext'
import { Password } from 'primereact/password'
import { Button } from 'primereact/button'
import { Toast } from 'primereact/toast'
import { useForm, Controller } from 'react-hook-form'
import { useLogin } from '@/hooks/useAuth'
import { useAuthStore } from '@/store/authStore'
import type { LoginRequest } from '@/services/authService'

function LoginPage() {
  const toast = useRef<Toast>(null)
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const { login, loading, error } = useLogin()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest>({
    defaultValues: { username: '', password: '' },
  })

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const onSubmit = async (data: LoginRequest) => {
    await login(data)
    if (error) {
      toast.current?.show({ severity: 'error', summary: 'Error', detail: error, life: 3000 })
    }
  }

  return (
    <div className="flex align-items-center justify-content-center min-h-screen surface-ground">
      <Toast ref={toast} />
      <Card className="w-full md:w-25rem shadow-4">
        <div className="text-center mb-5">
          <i className="pi pi-box text-5xl text-primary mb-3" />
          <h2 className="text-3xl font-bold text-900 m-0">ICUBE</h2>
          <p className="text-600 mt-2">Inicia sesión en tu cuenta</p>
        </div>

        {error && (
          <div className="p-3 mb-4 border-round" style={{ background: 'var(--red-50)', border: '1px solid var(--red-200)' }}>
            <span className="text-red-700 text-sm">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-column gap-4">
          <div className="flex flex-column gap-2">
            <label htmlFor="username" className="font-medium text-900">
              Usuario
            </label>
            <Controller
              name="username"
              control={control}
              rules={{ required: 'El usuario es requerido' }}
              render={({ field }) => (
                <InputText
                  id="username"
                  {...field}
                  placeholder="Tu usuario"
                  className={errors.username ? 'p-invalid w-full' : 'w-full'}
                />
              )}
            />
            {errors.username && (
              <small className="p-error">{errors.username.message}</small>
            )}
          </div>

          <div className="flex flex-column gap-2">
            <label htmlFor="password" className="font-medium text-900">
              Contraseña
            </label>
            <Controller
              name="password"
              control={control}
              rules={{ required: 'La contraseña es requerida' }}
              render={({ field }) => (
                <Password
                  id="password"
                  {...field}
                  placeholder="Tu contraseña"
                  feedback={false}
                  toggleMask
                  inputClassName={errors.password ? 'p-invalid w-full' : 'w-full'}
                  className="w-full"
                />
              )}
            />
            {errors.password && (
              <small className="p-error">{errors.password.message}</small>
            )}
          </div>

          <Button
            type="submit"
            label={loading ? 'Ingresando...' : 'Iniciar Sesión'}
            icon="pi pi-sign-in"
            loading={loading}
            className="w-full"
          />
        </form>

        <div className="text-center mt-4">
          <span className="text-600 text-sm">
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="text-primary font-medium no-underline hover:underline">
              Regístrate
            </Link>
          </span>
        </div>
      </Card>
    </div>
  )
}

export default LoginPage
