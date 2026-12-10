import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useNavigate } from 'react-router'
import { URLS } from '@/constants/urls'
import type { LoginRequest, LoginResponse } from '@/types/auth'
import { useMutation } from '@tanstack/react-query'
import { api } from '@/lib/api'

const schema = z.object({
  email: z.email('이메일 형식이 아닙니다'),
  password: z.string().min(1, '비밀번호를 입력해주세요'),
})

type LoginForm = z.infer<typeof schema>

export default function LoginPage() {

  const navigate = useNavigate()

  const form = useForm<LoginForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const loginMutation = useMutation({
    mutationFn: (values:LoginRequest) => api.post<LoginResponse>('/auth/login', values).then((res) => res.data),
    onSuccess:(data)=>{
      const {accessToken, refreshToken, ...user} = data
      localStorage.setItem('accessToken', accessToken)
      localStorage.setItem('refreshToken', refreshToken)
      localStorage.setItem('user', JSON.stringify(user))

      navigate(URLS.HOME, { replace: true })   
    }
  })

   const handleOnSubmit = (values: LoginForm) => {
    loginMutation.mutate(values)
  }
  return (
    <div className="flex min-h-screen w-full items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Logo</CardTitle>
        </CardHeader>
        <CardContent>
          <form id="userForm" onSubmit={form.handleSubmit(handleOnSubmit)} noValidate>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  {...form.register('email')}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" {...form.register('password')} />                
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          {loginMutation.isError && (
            <p className="text-xs text-destructive">이메일 또는 비밀번호를 확인해주세요</p>
          )}
          <Button type="submit" className="w-full" form="userForm" disabled={loginMutation.isPending}>
            Login
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
