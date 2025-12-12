import Link from 'next/link'
import { Mail, MapPin, Phone, Facebook, Instagram, Twitter, Linkedin, GraduationCap } from 'lucide-react'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-8 w-8 text-blue-400" />
              <h3 className="text-2xl font-bold">Talenta UMS</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Platform untuk menampilkan skill dan portofolio mahasiswa
              Universitas Muhammadiyah Surakarta
            </p>
            <p className="text-blue-400 font-semibold text-sm mt-3">
              Mencerahkan, Unggul, Mendunia
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Menu</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-blue-400">›</span> Home
                </Link>
              </li>
              <li>
                <Link href="/talents" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-blue-400">›</span> Explore Talents
                </Link>
              </li>
              <li>
                <Link href="/auth/register" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-blue-400">›</span> Daftar
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-blue-400">›</span> Login
                </Link>
              </li>
              <li>
                <a href="https://www.ums.ac.id" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-blue-400">›</span> UMS Official
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Kontak</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="flex-shrink-0 mt-1 text-blue-400" />
                <span>
                  Jl. A. Yani, Pabelan, Kartasura, Sukoharjo, Jawa Tengah
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-blue-400" />
                <a href="tel:+62271717417" className="hover:text-white transition-colors">
                  +62 (271) 717-417
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-blue-400" />
                <a
                  href="mailto:info@ums.ac.id"
                  className="hover:text-white transition-colors"
                >
                  info@ums.ac.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>
              © {currentYear} Talenta Mahasiswa UMS. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="https://facebook.com/umsofficial" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com/umsofficial" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://twitter.com/umsofficial" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
