'use client'

import { useEffect, useState } from 'react'
import { mahasiswaAPI } from '@/lib/api/endpoints'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export default function Home() {
  const [talents, setTalents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    mahasiswaAPI.getLatest()
      .then(r => {
        // Handle if response is an array or has results property
        const data = Array.isArray(r.data) ? r.data : (r.data.results || [])
        setTalents(data)
      })
      .catch(err => {
        console.error('Error fetching talents:', err)
        setTalents([])
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <main>
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Talenta Mahasiswa UMS</h1>
          <p className="text-xl mb-8">Showcase your skills and portfolio</p>
          <Link href="/talents"><Button className="text-lg px-8 py-3">Explore Talents</Button></Link>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">Latest Talents ⭐</h2>
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : talents.length === 0 ? (
          <p className="text-center text-gray-500">No talents available yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {talents.map((t: any) => (
              <Link key={t.id} href={`/talents/${t.id}`}>
                <Card className="hover:shadow-xl cursor-pointer">
                  {t.foto_profil && <img src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${t.foto_profil}`} alt={t.nama} className="w-full h-40 object-cover rounded mb-4" />}
                  <h3 className="font-bold text-lg">{t.nama}</h3>
                  <p className="text-gray-600">{t.prodi}</p>
                  <p className="text-sm mt-2 text-gray-700 line-clamp-2">{t.bio}</p>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}