import { useRef } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Card } from 'primereact/card'
import { InputText } from 'primereact/inputtext'
import { Password } from 'primereact/password'
import { Button } from 'primereact/button'
import { Toast } from 'primereact/toast'
import { useForm, Controller } from 'react-hook-form'
import { useRegister } from '@/hooks/useAuth'
import { useAuthStore } from '@/store/authStore'
import type { RegisterRequest } from '@/services/authService'

function RegisterPage() {
  const toast = useRef<Toast>(null)
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const { register, loading, error } = useRegister()

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RegisterRequest & { confirmPassword: string }>({
    defaultValues: { username: '', email: '', password: '', fullName: '', confirmPassword: '' },
  })

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const onSubmit = async (data: RegisterRequest & { confirmPassword: string }) => {
    const { confirmPassword, ...registerData } = data
    await register(registerData)
    if (error) {
      toast.current?.show({ severity: 'error', summary: 'Error', detail: error, life: 3000 })
    } else {
      toast.current?.show({ severity: 'success', summary: 'Éxito', detail: 'Usuario creado. Por favor inicia sesión.', life: 3000 })
    }
  }

  return (
    <div className="flex align-items-center justify-content-center min-h-screen surface-ground">
      <Toast ref={toast} />
      <Card className="w-full md:w-30rem shadow-4">
        <div className="text-center mb-5">
          <i className="pi pi-box text-5xl text-primary mb-3" />
          <h2 className="text-3xl font-bold text-900 m-0">ICUBE</h2>
          <p className="text-600 mt-2">Crea tu cuenta</p>
        </div>

        {error && (
          <div className="p-3 mb-4 border-round" style={{ background: 'var(--red-50)', border: '1px solid var(--red-200)' }}>
            <span className="text-red-700 text-sm">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-column gap-3">
          <div className="flex flex-column gap-2">
            <label htmlFor="fullName" className="font-medium text-900">Nombre completo</label>
            <Controller
              name="fullName"
              control={control}
              render={({ field }) => (
                <InputText id="fullName" {...field} placeholder="Juan Pérez" className="w-full" />
              )}
            />
          </div>

          <div className="flex flex-column gap-2">
            <label htmlFor="username" className="font-medium text-900">Usuario *</label>
            <Controller
              name="username"
              control={control}
              rules={{ required: 'El usuario es requerido', minLength: { value: 3, message: 'Mínimo 3 caracteres' } }}
              render={({ field }) => (
                <InputText id="username" {...field} placeholder="miusuario" className={errors.username ? 'p-invalid w-full' : 'w-full'} />
              )}
            />
            {errors.username && <small className="p-error">{errors.username.message}</small>}
          </div>

          <div className="flex flex-column gap-2">
            <label htmlFor="email" className="font-medium text-900">Email *</label>
            <Controller
              name="email"
              control={control}
              rules={{
                required: 'El email es requerido',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Email inválido' },
              }}
              render={({ field }) => (
                <InputText id="email" {...field} type="email" placeholder="correo@ejemplo.com" className={errors.email ? 'p-invalid w-full' : 'w-full'} />
              )}
            />
            {errors.email && <small className="p-error">{errors.email.message}</small>}
          </div>

          <div className="flex flex-column gap-2">
            <label htmlFor="password" className="font-medium text-900">Contraseña *</label>
            <Controller
              name="password"
              control={control}
              rules={{ required: 'La contraseña es requerida', minLength: { value: 6, message: 'Mínimo 6 caracteres' } }}
              render={({ field }) => (
                <Password
                  id="password"
                  {...field}
                  placeholder="Contraseña segura"
                  toggleMask
                  inputClassName={errors.password ? 'p-invalid w-full' : 'w-full'}
                  className="w-full"
                />
              )}
            />
            {errors.password && <small className="p-error">{errors.password.message}</small>}
          </div>

          <Button
            type="submit"
            label={loading ? 'Creando cuenta...' : 'Registrarse'}
            icon="pi pi-user-plus"
            loading={loading}
            className="w-full mt-2"
          />
        </form>

        <div className="text-center mt-4">
          <span className="text-600 text-sm">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="text-primary font-medium no-underline hover:underline">
              Inicia sesión
            </Link>
          </span>
        </div>
      </Card>
    </div>
  )
}

export default RegisterPage
