'use client'

import { useEffect, useState } from 'react'
import { mahasiswaAPI } from '@/lib/api/endpoints'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'

export default function Talents() {
  const [talents, setTalents] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true)
      mahasiswaAPI.getList({ search: search || undefined })
        .then(r => setTalents(r.data.results || r.data))
        .catch(err => console.error('Error fetching talents:', err))
        .finally(() => setLoading(false))
    }, 300)
    return () => clearTimeout(timer)
  }, [search])

  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Browse Talents</h1>
      <Input placeholder="Search talents..." value={search} onChange={(e) => setSearch(e.target.value)} />
      {loading && <p className="text-center mt-4">Loading...</p>}
      {!loading && talents.length === 0 && <p className="text-center mt-4 text-gray-500">No talents found</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {talents.map((t: any) => (
          <Link key={t.id} href={`/talents/${t.id}`}>
            <Card className="hover:shadow-xl cursor-pointer">
              {t.foto_profil && <img src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${t.foto_profil}`} alt={t.nama} className="w-full h-48 object-cover rounded mb-4" />}
              <h3 className="font-bold text-lg">{t.nama}</h3>
              <p className="text-gray-600">{t.prodi}</p>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  )
}