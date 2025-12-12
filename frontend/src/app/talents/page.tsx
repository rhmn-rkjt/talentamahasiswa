'use client'

import { useEffect, useState } from 'react'
import { mahasiswaAPI } from '@/lib/api/endpoints'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { CardSkeleton } from '@/components/ui/Skeleton'
import { Search, Filter, Users, Sparkles } from 'lucide-react'
import Image from 'next/image'

export default function Talents() {
  const [talents, setTalents] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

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
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4 animate-fadeIn">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-2">
              <Sparkles className="h-4 w-4 text-yellow-300" />
              <span className="text-sm font-medium">Temukan Talenta Terbaik</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold">
              Jelajahi Talenta
            </h1>
            <p className="text-xl text-blue-100">
              Ribuan mahasiswa berbakat siap berkolaborasi
            </p>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-6">
            <Input
              icon={<Search className="h-5 w-5 text-gray-400" />}
              placeholder="Cari nama, prodi, atau skill..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="text-lg"
            />
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="container mx-auto px-4 py-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => <CardSkeleton key={i} />)}
          </div>
        ) : talents.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-blue-100 mb-6">
              <Users className="h-12 w-12 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {search ? 'Tidak Ada Hasil' : 'Belum Ada Talenta'}
            </h3>
            <p className="text-gray-500 text-lg">
              {search 
                ? `Tidak ditemukan talenta dengan kata kunci "${search}"`
                : 'Jadilah yang pertama untuk bergabung!'}
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                Ditemukan <span className="font-semibold text-blue-600">{talents.length}</span> talenta
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {talents.map((t: any) => (
                <Link key={t.id} href={`/talents/${t.id}`}>
                  <Card hover className="cursor-pointer h-full overflow-hidden group">
                    <div className="relative h-56 bg-gradient-to-br from-blue-100 to-indigo-100 overflow-hidden">
                      {t.foto_profil ? (
                        <Image
                          src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${t.foto_profil}`}
                          alt={t.nama}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <Users className="h-20 w-20 text-blue-300" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-lg mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">
                        {t.nama}
                      </h3>
                      <p className="text-blue-600 text-sm font-medium mb-2 line-clamp-1">
                        {t.prodi}
                      </p>
                      {t.bio && (
                        <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                          {t.bio}
                        </p>
                      )}
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  )
}