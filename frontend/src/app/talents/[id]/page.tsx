'use client'

import { useEffect, useState } from 'react'
import { mahasiswaAPI } from '@/lib/api/endpoints'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export default function TalentDetail({ params }: any) {
  const [talent, setTalent] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    mahasiswaAPI.getDetail(params.id)
      .then(r => setTalent(r.data))
      .finally(() => setLoading(false))
  }, [params.id])

  if (loading) return <p className="text-center py-12">Loading...</p>
  if (!talent) return <p className="text-center py-12">Not found</p>

  return (
    <main className="container mx-auto px-4 py-12 max-w-2xl">
      <Card>
        {talent.foto_profil && <img src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${talent.foto_profil}`} alt={talent.nama} className="w-full h-64 object-cover rounded mb-6" />}
        <h1 className="text-4xl font-bold mb-2">{talent.nama}</h1>
        <p className="text-lg text-gray-600 mb-4">{talent.prodi}</p>
        <p className="text-gray-700 mb-6">{talent.bio}</p>
        <div className="flex gap-4">
          <Button onClick={() => window.location.href = `mailto:${talent.email}`}>📧 Contact</Button>
          <Button variant="outline" onClick={() => mahasiswaAPI.downloadCV(talent.id).then(r => {
            const url = URL.createObjectURL(new Blob([r.data]))
            const a = document.createElement('a')
            a.href = url
            a.download = `${talent.nama}_CV.pdf`
            a.click()
          }).catch(err => alert('Failed to download CV'))}>📄 CV</Button>
        </div>
        {talent.linkedin && <a href={talent.linkedin} target="_blank" className="text-blue-600 mt-4 inline-block">LinkedIn</a>}
      </Card>
    </main>
  )
}
