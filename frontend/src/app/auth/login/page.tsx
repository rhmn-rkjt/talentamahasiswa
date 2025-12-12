'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { authAPI } from '@/lib/api/endpoints'
import { useAuthStore } from '@/lib/store/authStore'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import Link from 'next/link'
import { User, Lock, LogIn, GraduationCap } from 'lucide-react'

export default function Login() {
  const router = useRouter()
  const { setAuth } = useAuthStore()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await authAPI.login(form)
      localStorage.setItem('access_token', res.data.tokens.access)
      localStorage.setItem('refresh_token', res.data.tokens.refresh)
      setAuth(res.data.user, res.data.tokens.access)
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.error || 'Username atau password salah')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="w-full max-w-md">
        {/* Logo & Title */}
        <div className="text-center mb-8 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl mb-4 shadow-lg">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Selamat Datang Kembali</h1>
          <p className="text-gray-600">Login ke akun Talenta UMS Anda</p>
        </div>

        <Card className="shadow-2xl border-0 animate-fadeIn">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm text-center font-medium">{error}</p>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Username"
              icon={<User className="h-5 w-5" />}
              value={form.username}
              onChange={(e) => setForm({...form, username: e.target.value})}
              placeholder="Masukkan username"
              required
            />
            <Input
              label="Password"
              type="password"
              icon={<Lock className="h-5 w-5" />}
              value={form.password}
              onChange={(e) => setForm({...form, password: e.target.value})}
              placeholder="Masukkan password"
              required
            />
            
            <Button 
              type="submit" 
              className="w-full" 
              size="lg"
              loading={loading}
            >
              <LogIn className="h-5 w-5 mr-2" />
              {loading ? 'Memproses...' : 'Login'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Belum punya akun?{' '}
              <Link href="/auth/register" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                Daftar Sekarang
              </Link>
            </p>
          </div>
        </Card>

        <p className="text-center text-sm text-gray-500 mt-6">
          Platform Talenta Mahasiswa UMS
        </p>
      </div>
    </div>
  )
}
