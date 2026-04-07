import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { Button, Input, Label } from '@/shared/components/ui';
import { DEMO_CREDENTIALS } from '@/shared/mocks';
import { useAuth } from '../hooks/useAuth';
import { loginSchema, type LoginFormData } from '../schemas/loginSchema';

export function LoginPage() {
  const { login, isLoggingIn, loginError, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from =
    (location.state as { from?: { pathname: string } } | null)?.from?.pathname ?? '/dashboard';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: DEMO_CREDENTIALS.email,
      password: DEMO_CREDENTIALS.password,
    },
  });

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data);
      void navigate(from, { replace: true });
    } catch {
      // Error handled via loginError
    }
  };

  return (
    <div className="flex min-h-dvh">
      {/* Brand panel */}
      <div className="hidden w-1/2 flex-col justify-between bg-sidebar p-12 lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-xl font-semibold">AI Task Manager</span>
        </div>
        <div>
          <h1 className="text-4xl font-bold leading-tight text-foreground">
            Manage projects with clarity and speed
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A modern productivity app built for teams who value focus, flow, and intelligent
            assistance.
          </p>
        </div>
        <p className="text-sm text-muted-foreground">
          Portfolio project — Frontend Engineering showcase
        </p>
      </div>

      {/* Login form */}
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-semibold">AI Task Manager</span>
            </div>
          </div>

          <h2 className="text-2xl font-semibold">Welcome back</h2>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to your account to continue</p>

          <form
            onSubmit={(e) => void handleSubmit(onSubmit)(e)}
            className="mt-8 space-y-4"
            noValidate
          >
            <div className="space-y-2">
              <Label htmlFor="email" required>
                Email
              </Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                error={!!errors.email}
                {...register('email')}
              />
              {errors.email && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" required>
                Password
              </Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                error={!!errors.password}
                {...register('password')}
              />
              {errors.password && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.password.message}
                </p>
              )}
            </div>

            {loginError && (
              <p
                className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive"
                role="alert"
              >
                {loginError instanceof Error ? loginError.message : 'Login failed'}
              </p>
            )}

            <Button type="submit" className="w-full" isLoading={isLoggingIn}>
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Demo: {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}
          </p>
        </div>
      </div>
    </div>
  );
}
