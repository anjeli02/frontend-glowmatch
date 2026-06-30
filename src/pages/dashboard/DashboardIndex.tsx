import { Link } from "react-router-dom";
import { useAdminStore } from "../../store/useAdminStore";

export default function DashboardIndex() {
  const { products, criteria, history } = useAdminStore();

  const stats = [
    { label: "Produk Terdaftar", value: products.length, to: "/dashboard/produk", icon: "🧴" },
    { label: "Kriteria SAW Aktif", value: criteria.length, to: "/dashboard/kriteria", icon: "⚖️" },
    { label: "Riwayat Konsultasi", value: history.length, to: "/dashboard/riwayat", icon: "📋" },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-stone-800 mb-1">Ringkasan</h1>
      <p className="text-stone-500 text-sm mb-8">Pantau data master perhitungan SAW di sini.</p>

      <div className="grid sm:grid-cols-3 gap-5 mb-10">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="bg-white border border-rose-50 rounded-3xl p-6 hover:shadow-[0_10px_30px_-10px_rgba(240,77,110,0.25)] transition"
          >
            <div className="text-2xl mb-3">{s.icon}</div>
            <p className="font-display font-bold text-3xl text-stone-800">{s.value}</p>
            <p className="text-sm text-stone-500">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="bg-brand-50 rounded-3xl p-6">
        <h2 className="font-semibold text-stone-700 mb-2">Alur Sistem SPK (SAW)</h2>
        <p className="text-sm text-stone-500 leading-relaxed">
          data produk → nilai kriteria (harga, efektivitas, rating, bahan alami, kemudahan) → normalisasi
          benefit/cost → dikalikan bobot dari customer → diranking dari skor tertinggi → ditampilkan sebagai
          rekomendasi.
        </p>
      </div>
    </div>
  );
}
