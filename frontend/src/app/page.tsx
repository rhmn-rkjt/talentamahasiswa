'use client'

import { useEffect, useState } from 'react'
import { mahasiswaAPI } from '@/lib/api/endpoints'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { CardSkeleton } from '@/components/ui/Skeleton'
import { ArrowRight, Sparkles, Users, Award, TrendingUp } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const [talents, setTalents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    mahasiswaAPI.getLatest()
      .then(r => {
        const data = Array.isArray(r.data) ? r.data : (r.data.results || [])
        setTalents(data)
      })
      .catch(err => {
        console.error('Error fetching talents:', err)
        setTalents([])
      })
      .finally(() => setLoading(false))
  }, [])

  const stats = [
    { icon: Users, label: 'Active Students', value: '1,000+' },
    { icon: Award, label: 'Skills Listed', value: '500+' },
    { icon: TrendingUp, label: 'Success Stories', value: '200+' },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
        
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fadeIn">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <Sparkles className="h-4 w-4 text-yellow-300" />
              <span className="text-sm font-medium">Showcase Your Talent</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Temukan & Tampilkan
              <span className="block bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-300 bg-clip-text text-transparent">
                Talenta Mahasiswa UMS
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto">
              Platform untuk menampilkan skill, portofolio, dan prestasi mahasiswa Universitas Muhammadiyah Surakarta
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link href="/talents">
                <Button size="lg" className="group text-lg px-8 shadow-2xl hover:shadow-blue-500/50 transition-all">
                  Jelajahi Talenta
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/30 hover:bg-white/20">
                  Daftar Sekarang
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="container mx-auto px-4 pb-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all"
              >
                <stat.icon className="h-8 w-8 text-yellow-300 mb-3" />
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-blue-100 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Talents Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-900 to-blue-600 bg-clip-text text-transparent">
              Talenta Terbaru
            </h2>
            <p className="text-gray-600">Mahasiswa berbakat yang baru bergabung</p>
          </div>
          <Link href="/talents">
            <Button variant="outline" className="group">
              Lihat Semua
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => <CardSkeleton key={i} />)}
          </div>
        ) : talents.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-4">
              <Users className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Belum Ada Talenta</h3>
            <p className="text-gray-500">Jadilah yang pertama untuk bergabung!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {talents.slice(0, 6).map((t: any) => (
              <Link key={t.id} href={`/talents/${t.id}`}>
                <Card hover className="cursor-pointer h-full overflow-hidden group">
                  <div className="relative h-48 bg-gradient-to-br from-blue-100 to-indigo-100 overflow-hidden">
                    {t.foto_profil ? (
                      <Image
                        src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${t.foto_profil}`}
                        alt={t.nama}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <Users className="h-16 w-16 text-blue-300" />
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-xl mb-1 group-hover:text-blue-600 transition-colors">
                      {t.nama}
                    </h3>
                    <p className="text-blue-600 text-sm font-medium mb-3">{t.prodi}</p>
                    <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                      {t.bio || 'Mahasiswa berbakat dari UMS'}
                    </p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}