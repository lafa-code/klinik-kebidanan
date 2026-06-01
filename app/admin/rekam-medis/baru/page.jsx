'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function RekamMedisBaru() {
    const router = useRouter()
    const [pasienList, setPasienList] = useState([])
    const [search, setSearch] = useState('')
    const [pasienDipilih, setPasienDipilih] = useState(null)
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        tanggal_kunjungan: new Date().toISOString().split('T')[0],
        keluhan: '',
        diagnosa: '',
        tekanan_darah: '',
        berat_badan: '',
        usia_kehamilan: '',
        tindakan: '',
        obat: '',
        catatan: '',
        dokter: ''
    })

    useEffect(() => {
        if (search.length > 1) fetchPasien()
        else setPasienList([])
    }, [search])

    async function fetchPasien() {
        const { data } = await supabase
            .from('pasien')
            .select('*')
            .ilike('nama', `%${search}%`)
            .limit(5)
        setPasienList(data || [])
    }

    async function handleSimpan(e) {
        e.preventDefault()
        if (!pasienDipilih) { alert('Pilih pasien dulu!'); return }
        setLoading(true)

        const { error } = await supabase.from('rekam_medis').insert([{
            ...form,
            pasien_id: pasienDipilih.id,
            berat_badan: form.berat_badan || null,
            usia_kehamilan: form.usia_kehamilan || null,
        }])

        if (error) {
            alert('Error: ' + error.message)
            setLoading(false)
        } else {
            router.push(`/admin/pasien/${pasienDipilih.id}`)
        }
    }

    return (
        <main className="min-h-screen bg-pink-50 p-6">
            <div className="max-w-2xl mx-auto">
                <button onClick={() => router.back()}
                    className="text-pink-500 text-sm mb-2">← Kembali</button>
                <h1 className="text-2xl font-bold text-pink-700 mb-6">Input Rekam Medis</h1>

                {/* Pilih Pasien */}
                <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
                    <h2 className="font-semibold text-gray-700 mb-3">Pilih Pasien</h2>
                    {pasienDipilih ? (
                        <div className="flex justify-between items-center bg-pink-50 rounded-xl p-3">
                            <div>
                                <p className="font-semibold text-pink-700">{pasienDipilih.nama}</p>
                                <p className="text-sm text-gray-400">{pasienDipilih.no_hp}</p>
                            </div>
                            <button onClick={() => setPasienDipilih(null)}
                                className="text-sm text-gray-400 hover:text-red-400">Ganti</button>
                        </div>
                    ) : (
                        <div className="relative">
                            <input
                                placeholder="🔍 Ketik nama pasien..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="w-full border rounded-xl px-4 py-2 text-sm" />
                            {pasienList.length > 0 && (
                                <div className="absolute top-full left-0 right-0 bg-white border rounded-xl shadow-lg mt-1 z-10">
                                    {pasienList.map(p => (
                                        <div key={p.id}
                                            onClick={() => { setPasienDipilih(p); setSearch(''); setPasienList([]) }}
                                            className="px-4 py-3 hover:bg-pink-50 cursor-pointer text-sm border-b last:border-0">
                                            <p className="font-medium text-gray-700">{p.nama}</p>
                                            <p className="text-gray-400">{p.no_hp}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Form Rekam Medis */}
                <form onSubmit={handleSimpan} className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                    <h2 className="font-semibold text-gray-700">Data Kunjungan</h2>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs text-gray-500 mb-1 block">Tanggal Kunjungan</label>
                            <input type="date" value={form.tanggal_kunjungan}
                                onChange={e => setForm({ ...form, tanggal_kunjungan: e.target.value })}
                                className="w-full border rounded-lg px-3 py-2 text-sm bg-white" />
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 mb-1 block">Dokter/Bidan</label>
                            <input placeholder="Nama dokter" value={form.dokter}
                                onChange={e => setForm({ ...form, dokter: e.target.value })}
                                className="w-full border rounded-lg px-3 py-2 text-sm bg-white" />
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 mb-1 block">Tekanan Darah</label>
                            <input placeholder="120/80" value={form.tekanan_darah}
                                onChange={e => setForm({ ...form, tekanan_darah: e.target.value })}
                                className="w-full border rounded-lg px-3 py-2 text-sm bg-white" />
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 mb-1 block">Berat Badan (kg)</label>
                            <input type="number" placeholder="60" value={form.berat_badan}
                                onChange={e => setForm({ ...form, berat_badan: e.target.value })}
                                className="w-full border rounded-lg px-3 py-2 text-sm bg-white" />
                        </div>
                        <div className="col-span-2">
                            <label className="text-xs text-gray-500 mb-1 block">Usia Kehamilan (minggu, kosongkan jika tidak hamil)</label>
                            <input type="number" placeholder="12" value={form.usia_kehamilan}
                                onChange={e => setForm({ ...form, usia_kehamilan: e.target.value })}
                                className="w-full border rounded-lg px-3 py-2 text-sm bg-white" />
                        </div>
                    </div>

                    <div>
                        <label className="text-xs text-gray-500 mb-1 block">Keluhan</label>
                        <textarea placeholder="Keluhan pasien..." value={form.keluhan}
                            onChange={e => setForm({ ...form, keluhan: e.target.value })}
                            className="w-full border rounded-lg px-3 py-2 text-sm bg-white" rows={2} />
                    </div>
                    <div>
                        <label className="text-xs text-gray-500 mb-1 block">Diagnosa</label>
                        <textarea placeholder="Diagnosa dokter..." value={form.diagnosa}
                            onChange={e => setForm({ ...form, diagnosa: e.target.value })}
                            className="w-full border rounded-lg px-3 py-2 text-sm bg-white" rows={2} />
                    </div>
                    <div>
                        <label className="text-xs text-gray-500 mb-1 block">Tindakan</label>
                        <textarea placeholder="Tindakan yang dilakukan..." value={form.tindakan}
                            onChange={e => setForm({ ...form, tindakan: e.target.value })}
                            className="w-full border rounded-lg px-3 py-2 text-sm bg-white" rows={2} />
                    </div>
                    <div>
                        <label className="text-xs text-gray-500 mb-1 block">Obat</label>
                        <input placeholder="Nama obat yang diberikan" value={form.obat}
                            onChange={e => setForm({ ...form, obat: e.target.value })}
                            className="w-full border rounded-lg px-3 py-2 text-sm bg-white" />
                    </div>
                    <div>
                        <label className="text-xs text-gray-500 mb-1 block">Catatan Tambahan</label>
                        <textarea placeholder="Catatan lainnya..." value={form.catatan}
                            onChange={e => setForm({ ...form, catatan: e.target.value })}
                            className="w-full border rounded-lg px-3 py-2 text-sm bg-white" rows={2} />
                    </div>

                    <button type="submit" disabled={loading}
                        className="bg-pink-600 text-white py-3 rounded-xl font-semibold hover:bg-pink-700 transition">
                        {loading ? 'Menyimpan...' : 'Simpan Rekam Medis'}
                    </button>
                </form>
            </div>
        </main>
    )
}