'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'
import { useRouter, useParams } from 'next/navigation'
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend
} from 'recharts'

export default function DetailPasien() {
    const router = useRouter()
    const params = useParams()
    const [pasien, setPasien] = useState(null)
    const [rekamMedis, setRekamMedis] = useState([])
    const [tab, setTab] = useState('riwayat')

    useEffect(() => {
        if (params?.id) fetchData()
    }, [params])

    async function fetchData() {
        const { data: p } = await supabase
            .from('pasien').select('*').eq('id', params.id).single()
        setPasien(p)

        const { data: rm } = await supabase
            .from('rekam_medis').select('*')
            .eq('pasien_id', params.id)
            .order('tanggal_kunjungan', { ascending: true })
        setRekamMedis(rm || [])
    }

    // Siapkan data grafik
    const dataGrafik = rekamMedis.map(rm => {
        const td = rm.tekanan_darah || ''
        const sistolik = td ? parseInt(td.split('/')[0]) : null
        const diastolik = td ? parseInt(td.split('/')[1]) : null
        return {
            tanggal: rm.tanggal_kunjungan,
            sistolik: isNaN(sistolik) ? null : sistolik,
            diastolik: isNaN(diastolik) ? null : diastolik,
            berat: rm.berat_badan ? parseFloat(rm.berat_badan) : null,
            usia_kehamilan: rm.usia_kehamilan || null,
        }
    })

    if (!pasien) return <div className="p-6 text-center text-gray-400">Memuat...</div>

    return (
        <main className="min-h-screen bg-pink-50 p-6">
            <div className="max-w-2xl mx-auto">
                <button onClick={() => router.push('/admin/pasien')}
                    className="text-pink-500 text-sm mb-2">← Data Pasien</button>

                {/* Profil Pasien */}
                <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-2xl font-bold text-pink-700">{pasien.nama}</h1>
                            <p className="text-gray-400 text-sm mt-1">NIK: {pasien.nik || '-'}</p>
                        </div>
                        <span className="bg-pink-100 text-pink-600 text-xs px-3 py-1 rounded-full">
                            {pasien.golongan_darah || '-'}
                        </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
                        <div>
                            <p className="text-gray-400">No. HP</p>
                            <p className="font-medium">{pasien.no_hp || '-'}</p>
                        </div>
                        <div>
                            <p className="text-gray-400">Tanggal Lahir</p>
                            <p className="font-medium">{pasien.tanggal_lahir || '-'}</p>
                        </div>
                        <div className="col-span-2">
                            <p className="text-gray-400">Alamat</p>
                            <p className="font-medium">{pasien.alamat || '-'}</p>
                        </div>
                    </div>
                </div>

                {/* Tombol Input */}
                <button onClick={() => router.push('/admin/rekam-medis/baru')}
                    className="w-full bg-pink-600 text-white py-3 rounded-xl font-semibold hover:bg-pink-700 transition mb-4">
                    + Input Rekam Medis Baru
                </button>

                {/* Tab */}
                <div className="flex gap-2 mb-4">
                    {['riwayat', 'grafik'].map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${tab === t
                                    ? 'bg-pink-600 text-white'
                                    : 'bg-white text-gray-500 hover:bg-pink-50'
                                }`}>
                            {t === 'riwayat' ? '📋 Riwayat' : '📊 Grafik'}
                        </button>
                    ))}
                </div>

                {/* Tab Riwayat */}
                {tab === 'riwayat' && (
                    <>
                        <h2 className="font-semibold text-gray-700 mb-3">
                            Riwayat Kunjungan ({rekamMedis.length})
                        </h2>
                        {rekamMedis.length === 0 ? (
                            <p className="text-center text-gray-400 py-6">Belum ada rekam medis</p>
                        ) : (
                            <div className="flex flex-col gap-3">
                                {[...rekamMedis].reverse().map(rm => (
                                    <div key={rm.id} className="bg-white rounded-2xl p-5 shadow-sm">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="font-semibold text-pink-600">{rm.tanggal_kunjungan}</span>
                                            <span className="text-xs text-gray-400">{rm.dokter || '-'}</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                                            <div>
                                                <p className="text-gray-400 text-xs">Tekanan Darah</p>
                                                <p className="font-medium">{rm.tekanan_darah || '-'}</p>
                                            </div>
                                            <div>
                                                <p className="text-gray-400 text-xs">Berat Badan</p>
                                                <p className="font-medium">{rm.berat_badan ? rm.berat_badan + ' kg' : '-'}</p>
                                            </div>
                                            {rm.usia_kehamilan && (
                                                <div>
                                                    <p className="text-gray-400 text-xs">Usia Kehamilan</p>
                                                    <p className="font-medium">{rm.usia_kehamilan} minggu</p>
                                                </div>
                                            )}
                                        </div>
                                        {rm.keluhan && <p className="text-sm text-gray-600 mb-1"><span className="text-gray-400">Keluhan:</span> {rm.keluhan}</p>}
                                        {rm.diagnosa && <p className="text-sm text-gray-600 mb-1"><span className="text-gray-400">Diagnosa:</span> {rm.diagnosa}</p>}
                                        {rm.obat && <p className="text-sm text-gray-600"><span className="text-gray-400">Obat:</span> {rm.obat}</p>}
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}

                {/* Tab Grafik */}
                {tab === 'grafik' && (
                    <div className="flex flex-col gap-4">
                        {/* Grafik Tekanan Darah */}
                        <div className="bg-white rounded-2xl p-5 shadow-sm">
                            <h3 className="font-semibold text-gray-700 mb-4">Tekanan Darah</h3>
                            {dataGrafik.filter(d => d.sistolik).length < 2 ? (
                                <p className="text-gray-400 text-sm text-center py-4">
                                    Butuh minimal 2 data kunjungan untuk tampil grafik
                                </p>
                            ) : (
                                <ResponsiveContainer width="100%" height={200}>
                                    <LineChart data={dataGrafik}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#fce7f3" />
                                        <XAxis dataKey="tanggal" tick={{ fontSize: 10 }} />
                                        <YAxis tick={{ fontSize: 10 }} domain={[60, 180]} />
                                        <Tooltip />
                                        <Legend />
                                        <Line type="monotone" dataKey="sistolik" stroke="#db2777" strokeWidth={2} dot={{ r: 4 }} name="Sistolik" />
                                        <Line type="monotone" dataKey="diastolik" stroke="#f9a8d4" strokeWidth={2} dot={{ r: 4 }} name="Diastolik" />
                                    </LineChart>
                                </ResponsiveContainer>
                            )}
                        </div>

                        {/* Grafik Berat Badan */}
                        <div className="bg-white rounded-2xl p-5 shadow-sm">
                            <h3 className="font-semibold text-gray-700 mb-4">Berat Badan (kg)</h3>
                            {dataGrafik.filter(d => d.berat).length < 2 ? (
                                <p className="text-gray-400 text-sm text-center py-4">
                                    Butuh minimal 2 data kunjungan untuk tampil grafik
                                </p>
                            ) : (
                                <ResponsiveContainer width="100%" height={200}>
                                    <LineChart data={dataGrafik}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#fce7f3" />
                                        <XAxis dataKey="tanggal" tick={{ fontSize: 10 }} />
                                        <YAxis tick={{ fontSize: 10 }} />
                                        <Tooltip />
                                        <Line type="monotone" dataKey="berat" stroke="#db2777" strokeWidth={2} dot={{ r: 4 }} name="Berat (kg)" />
                                    </LineChart>
                                </ResponsiveContainer>
                            )}
                        </div>

                        {/* Grafik Usia Kehamilan */}
                        {dataGrafik.some(d => d.usia_kehamilan) && (
                            <div className="bg-white rounded-2xl p-5 shadow-sm">
                                <h3 className="font-semibold text-gray-700 mb-4">Usia Kehamilan (minggu)</h3>
                                <ResponsiveContainer width="100%" height={200}>
                                    <LineChart data={dataGrafik}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#fce7f3" />
                                        <XAxis dataKey="tanggal" tick={{ fontSize: 10 }} />
                                        <YAxis tick={{ fontSize: 10 }} domain={[0, 42]} />
                                        <Tooltip />
                                        <Line type="monotone" dataKey="usia_kehamilan" stroke="#db2777" strokeWidth={2} dot={{ r: 4 }} name="Minggu" />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </main>
    )
}