export interface Mahasiswa {
  id: number
  nama: string
  nim: string
  prodi: string
  email: string
  bio: string
  foto_profil?: string
  linkedin?: string
  github?: string
  views_count: number
  is_active: boolean
}

export interface Skill {
  id: number
  nama: string
  level: string
}

export interface Talent {
  id: number
  judul: string
  deskripsi: string
  kategori?: string
  link_portfolio?: string
}