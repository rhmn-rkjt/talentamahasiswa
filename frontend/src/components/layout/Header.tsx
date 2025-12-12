'use client'

import Link from 'next/link'
import { useAuthStore } from '@/lib/store/authStore'
import { Button } from '@/components/ui/Button'
import { useRouter } from 'next/navigation'

export const Header = () => {
  const router = useRouter()
  const { isAuthenticated, user, logout } = useAuthStore()

  return (
    <header className="bg-gradient-to-r from-blue-700 to-blue-900 text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">🎓 Talenta UMS</Link>
        <div className="flex gap-4 items-center">
          <Link href="/talents">Browse</Link>
          {isAuthenticated ? (
            <>
              <span>{user?.username}</span>
              <Button variant="secondary" onClick={() => { logout(); router.push('/') }}>Logout</Button>
            </>
          ) : (
            <>
              <Link href="/auth/login">Login</Link>
              <Link href="/auth/register"><Button>Register</Button></Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}