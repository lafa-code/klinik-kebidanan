import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 shadow-sm sticky top-0 bg-white z-10">
        <div>
          <p className="font-bold text-pink-700 text-lg">🏥 Klinik Kebidanan</p>
          <p className="text-xs text-gray-400">Bidan Lia Farokhah</p>
        </div>
        <div className="flex gap-6 text-sm text-gray-600">
          <a href="#layanan" className="hover:text-pink-600">Layanan</a>
          <a href="#dokter" className="hover:text-pink-600">Dokter</a>
          <a href="#kontak" className="hover:text-pink-600">Kontak</a>
          <Link href="/login"
            className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700">
            Login Admin
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-pink-50 px-8 py-20 text-center">
        <p className="text-pink-500 font-medium mb-2">Klinik Kebidanan Terpercaya</p>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Kesehatan Ibu & Bayi<br />adalah Prioritas Kami
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto mb-8">
          Memberikan pelayanan kebidanan profesional dengan penuh kasih sayang.
          Kami siap mendampingi perjalanan kehamilan hingga persalinan Anda.
        </p>
        <div className="flex gap-4 justify-center">
          <a href="#kontak"
            className="bg-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-pink-700 transition">
            Daftar Sekarang
          </a>
          <a href="#layanan"
            className="border border-pink-300 text-pink-600 px-6 py-3 rounded-xl font-semibold hover:bg-pink-50 transition">
            Lihat Layanan
          </a>
        </div>
      </section>

      {/* Layanan */}
      <section id="layanan" className="px-8 py-16">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Layanan Kami</h2>
        <p className="text-center text-gray-400 mb-10">Pelayanan lengkap untuk ibu dan bayi</p>
        <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { icon: '🤰', title: 'Pemeriksaan Kehamilan', desc: 'ANC terpadu, USG, dan konsultasi gizi ibu hamil' },
            { icon: '👶', title: 'Persalinan', desc: 'Pendampingan persalinan normal dengan tenaga profesional' },
            { icon: '🍼', title: 'Perawatan Bayi Baru Lahir', desc: 'Pemeriksaan lengkap dan imunisasi bayi' },
            { icon: '💊', title: 'KB & Kontrasepsi', desc: 'Konsultasi dan pemasangan alat kontrasepsi' },
            { icon: '🩺', title: 'Pemeriksaan Nifas', desc: 'Kontrol pasca persalinan ibu dan bayi' },
            { icon: '🌸', title: 'Kesehatan Reproduksi', desc: 'Konsultasi kesehatan wanita usia subur' },
          ].map((s, i) => (
            <div key={i} className="bg-white border border-pink-100 rounded-2xl p-6 hover:shadow-md transition">
              <p className="text-3xl mb-3">{s.icon}</p>
              <p className="font-semibold text-gray-700 mb-2">{s.title}</p>
              <p className="text-sm text-gray-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dokter */}
      <section id="dokter" className="bg-pink-50 px-8 py-16">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-10">Tenaga Medis Kami</h2>
        <div className="flex justify-center gap-8">
          {[
            { nama: 'Bidan Lia Farokhah', jabatan: 'Bidan Utama', pengalaman: '10+ tahun pengalaman' },
            { nama: 'Dr. Spesialis Kandungan', jabatan: 'Dokter SpOG', pengalaman: 'Konsultasi setiap Selasa & Kamis' },
          ].map((d, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm text-center w-56">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                👩‍⚕️
              </div>
              <p className="font-semibold text-gray-700">{d.nama}</p>
              <p className="text-pink-500 text-sm mt-1">{d.jabatan}</p>
              <p className="text-gray-400 text-xs mt-2">{d.pengalaman}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Kontak */}
      <section id="kontak" className="px-8 py-16">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-10">Hubungi Kami</h2>
        <div className="max-w-2xl mx-auto grid grid-cols-2 gap-6">
          {[
            { icon: '📍', label: 'Alamat', value: 'Jl. Contoh No. 1, Yogyakarta' },
            { icon: '📞', label: 'Telepon', value: '0812-xxxx-xxxx' },
            { icon: '🕐', label: 'Jam Buka', value: 'Senin–Sabtu, 08.00–20.00' },
            { icon: '💬', label: 'WhatsApp', value: 'Chat langsung dengan kami' },
          ].map((k, i) => (
            <div key={i} className="flex gap-4 items-start bg-pink-50 rounded-2xl p-4">
              <span className="text-2xl">{k.icon}</span>
              <div>
                <p className="text-xs text-gray-400">{k.label}</p>
                <p className="font-medium text-gray-700">{k.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-pink-700 text-white text-center py-6">
        <p className="font-semibold">Klinik Kebidanan Bidan Lia Farokhah</p>
        <p className="text-pink-200 text-sm mt-1">© 2025 · Melayani dengan sepenuh hati</p>
      </footer>

    </main>
  )
}