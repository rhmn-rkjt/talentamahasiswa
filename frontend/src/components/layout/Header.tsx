'use client'

import Link from 'next/link'
import { useAuthStore } from '@/lib/store/authStore'
import { Button } from '@/components/ui/Button'
import { useRouter, usePathname } from 'next/navigation'
import { Menu, X, User, LogOut, Search, GraduationCap } from 'lucide-react'
import { useState } from 'react'
import { clsx } from 'clsx'

export const Header = () => {
  const router = useRouter()
  const pathname = usePathname()
  const { isAuthenticated, user, logout } = useAuthStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActive = (path: string) => pathname === path

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/talents', label: 'Explore Talents' },
  ]

  return (
    <header className="bg-gradient-to-r from-blue-800 via-blue-900 to-blue-950 text-white shadow-2xl sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <GraduationCap className="h-8 w-8 group-hover:rotate-12 transition-transform duration-300" />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Talenta UMS
              </h1>
              <p className="text-xs text-blue-200">Mencerahkan, Unggul, Mendunia</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  'px-4 py-2 rounded-lg font-medium transition-all duration-300',
                  isActive(link.href)
                    ? 'bg-white text-blue-900 shadow-md'
                    : 'hover:bg-blue-700 hover:shadow-md'
                )}
              >
                {link.label}
              </Link>
            ))}

            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-blue-700 transition-all"
                >
                  <User className="h-4 w-4" />
                  <span className="font-medium">{user?.username}</span>
                </Link>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    logout()
                    router.push('/')
                  }}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/auth/login">
                  <Button variant="outline" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button size="sm">Register</Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-blue-700 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2 animate-fadeIn">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  'block px-4 py-3 rounded-lg font-medium transition-all',
                  isActive(link.href)
                    ? 'bg-white text-blue-900'
                    : 'hover:bg-blue-700'
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 px-4 py-3 rounded-lg hover:bg-blue-700"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <User className="h-4 w-4" />
                  {user?.username}
                </Link>
                <button
                  className="w-full text-left px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 flex items-center gap-2"
                  onClick={() => {
                    logout()
                    router.push('/')
                    setMobileMenuOpen(false)
                  }}
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <div className="space-y-2 pt-2">
                <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link href="/auth/register" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full">Register</Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  )
}