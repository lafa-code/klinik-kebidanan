'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
    const router = useRouter()
    const [totalPasien, setTotalPasien] = useState(0)
    const [kunjunganHariIni, setKunjunganHariIni] = useState(0)
    const [user, setUser] = useState(null)

    useEffect(() => {
        async function loadData() {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) { router.push('/login'); return }
            setUser(user)

            const { count: totalP } = await supabase
                .from('pasien').select('*', { count: 'exact', head: true })
            setTotalPasien(totalP || 0)

            const today = new Date().toISOString().split('T')[0]
            const { count: kunjungan } = await supabase
                .from('rekam_medis')
                .select('*', { count: 'exact', head: true })
                .eq('tanggal_kunjungan', today)
            setKunjunganHariIni(kunjungan || 0)
        }
        loadData()
    }, [])

    async function handleLogout() {
        await supabase.auth.signOut()
        router.push('/login')
    }

    return (
        <main className="min-h-screen bg-pink-50 p-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-pink-700">Dashboard Klinik</h1>
                        <p className="text-gray-500 text-sm">{user?.email}</p>
                    </div>
                    <button onClick={handleLogout}
                        className="bg-white border border-pink-300 text-pink-600 px-4 py-2 rounded-lg text-sm hover:bg-pink-50">
                        Keluar
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <p className="text-gray-500 text-sm mb-1">Total Pasien</p>
                        <p className="text-4xl font-bold text-pink-600">{totalPasien}</p>
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                        <p className="text-gray-500 text-sm mb-1">Kunjungan Hari Ini</p>
                        <p className="text-4xl font-bold text-pink-600">{kunjunganHariIni}</p>
                    </div>
                </div>

                {/* Menu */}
                <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => router.push('/admin/pasien')}
                        className="bg-white rounded-2xl p-6 shadow-sm text-left hover:bg-pink-50 transition">
                        <p className="text-lg font-semibold text-gray-700">👤 Data Pasien</p>
                        <p className="text-sm text-gray-400 mt-1">Cari dan kelola data pasien</p>
                    </button>
                    <button onClick={() => router.push('/admin/rekam-medis/baru')}
                        className="bg-white rounded-2xl p-6 shadow-sm text-left hover:bg-pink-50 transition">
                        <p className="text-lg font-semibold text-gray-700">📋 Input Rekam Medis</p>
                        <p className="text-sm text-gray-400 mt-1">Catat kunjungan pasien baru</p>
                    </button>
                </div>
            </div>
        </main>
    )
}