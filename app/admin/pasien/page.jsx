'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function DataPasien() {
    const router = useRouter()
    const [pasienList, setPasienList] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [form, setForm] = useState({
        nama: '', nik: '', tanggal_lahir: '',
        alamat: '', no_hp: '', golongan_darah: ''
    })

    useEffect(() => {
        fetchPasien()
    }, [search])

    async function fetchPasien() {
        setLoading(true)
        let query = supabase.from('pasien').select('*').order('created_at', { ascending: false })
        if (search) query = query.ilike('nama', `%${search}%`)
        const { data } = await query
        setPasienList(data || [])
        setLoading(false)
    }

    async function handleTambah(e) {
        e.preventDefault()
        const { data, error } = await supabase.from('pasien').insert([form])
        if (error) {
            alert('Error: ' + error.message)
        } else {
            setShowForm(false)
            setForm({ nama: '', nik: '', tanggal_lahir: '', alamat: '', no_hp: '', golongan_darah: '' })
            fetchPasien()
        }
    }

    return (
        <main className="min-h-screen bg-pink-50 p-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <button onClick={() => router.push('/admin/dashboard')}
                            className="text-pink-500 text-sm mb-1">← Dashboard</button>
                        <h1 className="text-2xl font-bold text-pink-700">Data Pasien</h1>
                    </div>
                    <button onClick={() => setShowForm(!showForm)}
                        className="bg-pink-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-pink-700">
                        + Tambah Pasien
                    </button>
                </div>

                {/* Form Tambah */}
                {showForm && (
                    <form onSubmit={handleTambah} className="bg-white rounded-2xl p-6 shadow-sm mb-6 grid grid-cols-2 gap-4">
                        <h2 className="col-span-2 font-semibold text-gray-700">Data Pasien Baru</h2>
                        <input required placeholder="Nama lengkap" value={form.nama}
                            onChange={e => setForm({ ...form, nama: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm col-span-2" />
                        <input placeholder="NIK" value={form.nik}
                            onChange={e => setForm({ ...form, nik: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm" />
                        <input placeholder="No. HP" value={form.no_hp}
                            onChange={e => setForm({ ...form, no_hp: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm" />
                        <input type="date" placeholder="Tanggal lahir" value={form.tanggal_lahir}
                            onChange={e => setForm({ ...form, tanggal_lahir: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm" />
                        <select value={form.golongan_darah}
                            onChange={e => setForm({ ...form, golongan_darah: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm">
                            <option value="">Golongan darah</option>
                            {['A', 'B', 'AB', 'O'].map(g => <option key={g}>{g}</option>)}
                        </select>
                        <textarea placeholder="Alamat" value={form.alamat}
                            onChange={e => setForm({ ...form, alamat: e.target.value })}
                            className="border rounded-lg px-3 py-2 text-sm col-span-2" rows={2} />
                        <div className="col-span-2 flex gap-2 justify-end">
                            <button type="button" onClick={() => setShowForm(false)}
                                className="border border-gray-300 px-4 py-2 rounded-lg text-sm">Batal</button>
                            <button type="submit"
                                className="bg-pink-600 text-white px-4 py-2 rounded-lg text-sm">Simpan</button>
                        </div>
                    </form>
                )}

                {/* Search */}
                <input
                    placeholder="🔍 Cari nama pasien..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full border rounded-xl px-4 py-3 text-sm mb-4 bg-white shadow-sm" />

                {/* List Pasien */}
                {loading ? (
                    <p className="text-center text-gray-400">Memuat data...</p>
                ) : pasienList.length === 0 ? (
                    <p className="text-center text-gray-400">Belum ada data pasien</p>
                ) : (
                    <div className="flex flex-col gap-3">
                        {pasienList.map(p => (
                            <div key={p.id}
                                onClick={() => router.push(`/admin/pasien/${p.id}`)}
                                className="bg-white rounded-2xl p-4 shadow-sm flex justify-between items-center cursor-pointer hover:bg-pink-50 transition">
                                <div>
                                    <p className="font-semibold text-gray-700">{p.nama}</p>
                                    <p className="text-sm text-gray-400">{p.nik || 'NIK belum diisi'} · {p.no_hp || '-'}</p>
                                </div>
                                <span className="text-pink-400 text-sm">Lihat →</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    )
}