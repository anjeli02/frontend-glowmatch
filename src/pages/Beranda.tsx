import { Link } from "react-router-dom";
import { Card } from "../component/ui/Card";
import { Collapse } from "../component/ui/Collapse";
import { useAdminStore } from "../store/useAdminStore";

const STEPS = [
  ["📝", "1. Isi Profil Kulit", "Pilih jenis kulit, keluhan, dan budget kamu."],
  ["⚖️", "2. Atur Prioritas", "Tentukan bobot: harga, efektivitas, rating, bahan alami, kemudahan."],
  ["🏆", "3. Dapatkan Ranking", "Sistem menormalisasi nilai tiap produk, mengalikan bobot, dan menampilkan skincare dengan skor tertinggi."],
];

const FAQ = [
  {
    title: "Apa itu GlowMatch?",
    description:
      "GlowMatch adalah SaaS rekomendasi skincare yang menggunakan Sistem Pendukung Keputusan (SPK) metode SAW (Simple Additive Weighting) untuk membantu kamu menemukan produk yang paling cocok dengan kondisi kulitmu.",
  },
  {
    title: "Bagaimana sistem menghitung rekomendasi?",
    description:
      "Setiap produk dinilai pada 5 kriteria: harga, efektivitas, rating, kandungan bahan alami, dan kemudahan pemakaian. Nilai tersebut dinormalisasi (benefit dibagi nilai terbesar, cost dibagi nilai terkecil), lalu dikalikan bobot yang kamu tentukan sendiri.",
  },
  {
    title: "Apakah hasilnya bisa berubah?",
    description:
      "Bisa. Jika kamu lebih mementingkan harga murah, produk yang lebih terjangkau akan naik ranking. Jika kamu mementingkan efektivitas, produk dengan skor efektivitas tertinggi akan naik.",
  },
];

export default function Beranda() {
  const { products } = useAdminStore();
  const brands = [...new Set(products.map((p) => p.brand))];

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-brand-100 rounded-full blur-3xl opacity-60" />
        <div className="absolute top-40 -left-24 w-72 h-72 bg-peach-100 rounded-full blur-3xl opacity-70" />
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-20 grid lg:grid-cols-2 gap-12 items-center relative">
          <div>
            <span className="inline-flex items-center gap-2 bg-brand-50 text-brand-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
              ✨ Didukung Metode SPK — SAW
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight text-stone-800 mb-5">
              Temukan Skincare yang <span className="text-brand-500">Benar-Benar Cocok</span> untuk Kulitmu
            </h1>
            <p className="text-stone-500 text-lg mb-8 max-w-md">
              GlowMatch menghitung skor setiap produk berdasarkan harga, efektivitas, rating, kandungan
              alami, dan kemudahan pakai — sesuai prioritasmu sendiri.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/konsultasi"
                className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-7 py-3.5 rounded-full shadow-[0_10px_30px_-10px_rgba(240,77,110,0.35)] transition"
              >
                Mulai Konsultasi Gratis →
              </Link>
              <Link
                to="/katalog"
                className="bg-white border border-stone-200 hover:border-brand-300 text-stone-700 font-semibold px-7 py-3.5 rounded-full transition"
              >
                Lihat Katalog
              </Link>
            </div>
            <div className="flex gap-8 mt-10 text-sm">
              <div>
                <p className="font-display font-bold text-2xl text-stone-800">{brands.length} Brand</p>
                <p className="text-stone-400">Mitra terdaftar</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-stone-800">{products.length}+ Produk</p>
                <p className="text-stone-400">Siap dianalisis</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-stone-800">5 Kriteria</p>
                <p className="text-stone-400">Penilaian SAW</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-linear-to-br from-brand-100 to-peach-100 rounded-[2.5rem] p-10 flex items-center justify-center">
              <div className="text-[10rem] leading-none">🧴</div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-[0_10px_30px_-10px_rgba(240,77,110,0.25)] p-4 flex items-center gap-3 border border-rose-50">
              <div className="w-10 h-10 bg-brand-500 rounded-full flex items-center justify-center text-white text-lg">🏆</div>
              <div>
                <p className="text-xs text-stone-400">Skor SAW Tertinggi</p>
                <p className="font-display font-bold text-stone-800">0.91 — Cocok untukmu</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center text-stone-800 mb-2">
          Bagaimana Cara Kerjanya?
        </h2>
        <p className="text-center text-stone-500 mb-12">
          Tiga langkah sederhana berbasis perhitungan SAW (Simple Additive Weighting)
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map(([icon, t, d]) => (
            <Card key={t}>
              <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-2xl mb-4">{icon}</div>
              <h3 className="font-display font-semibold text-stone-800 mb-1.5">{t}</h3>
              <p className="text-sm text-stone-500">{d}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* BRANDS */}
      <section className="bg-brand-50/60 py-14">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-stone-500 text-sm mb-6 uppercase tracking-wide">
            Brand yang dianalisis sistem kami
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {brands.map((b) => (
              <span key={b} className="bg-white px-5 py-2.5 rounded-full text-sm font-semibold text-stone-700 shadow-sm">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center text-stone-800 mb-10">
          Pertanyaan yang Sering Diajukan
        </h2>
        <div className="space-y-4">
          {FAQ.map((f) => (
            <Collapse key={f.title} title={f.title} description={f.description} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-stone-800 mb-3">
          Siap menemukan skincare yang tepat?
        </h2>
        <p className="text-stone-500 mb-8">Konsultasi hanya butuh waktu kurang dari 2 menit.</p>
        <Link
          to="/konsultasi"
          className="inline-block bg-brand-500 hover:bg-brand-600 text-white font-semibold px-8 py-4 rounded-full shadow-[0_10px_30px_-10px_rgba(240,77,110,0.35)] transition"
        >
          Mulai Konsultasi Sekarang
        </Link>
      </section>
    </div>
  );
}
