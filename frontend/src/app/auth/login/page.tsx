'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { authAPI } from '@/lib/api/endpoints'
import { useAuthStore } from '@/lib/store/authStore'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import Link from 'next/link'

export default function Login() {
  const router = useRouter()
  const { setAuth } = useAuthStore()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await authAPI.login(form)
      localStorage.setItem('access_token', res.data.tokens.access)
      setAuth(res.data.user, res.data.tokens.access)
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Card className="w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        <form onSubmit={handleSubmit}>
          <Input label="Username" value={form.username} onChange={(e) => setForm({...form, username: e.target.value})} required />
          <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} required />
          <Button type="submit" className="w-full" loading={loading}>Login</Button>
        </form>
        <p className="text-center mt-4">No account? <Link href="/auth/register" className="text-blue-600">Register</Link></p>
      </Card>
    </div>
  )
}
