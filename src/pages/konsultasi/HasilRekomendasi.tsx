import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ConsultShell from "../../component/ConsultShell";
import { useConsultStore } from "../../store/useConsultStore";
import { useAdminStore } from "../../store/useAdminStore";
import { formatRupiah } from "../../data/skincareData";
import type { SawResult } from "../../types/skincare";

const BAR_COLORS = ["bg-brand-500", "bg-rose-400", "bg-orange-400", "bg-emerald-400", "bg-sky-400"];

function ResultCard({ item, idx }: { item: SawResult; idx: number }) {
  const [open, setOpen] = useState(false);
  const { criteria } = useAdminStore();
  const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${item.rank}`;

  return (
    <div className={`bg-white rounded-3xl border p-6 ${idx === 0 ? "border-brand-300 shadow-[0_10px_30px_-10px_rgba(240,77,110,0.25)]" : "border-rose-50 shadow-sm"}`}>
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center text-3xl shrink-0">
            {item.image}
          </div>
          <div>
            <p className="text-xs text-stone-400 font-semibold">{medal} &middot; {item.category}</p>
            <h3 className="font-display font-bold text-lg text-stone-800">{item.brand} {item.name}</h3>
            <p className="text-sm text-stone-500">{item.tagline}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-stone-400">Skor SAW</p>
          <p className="font-display font-bold text-2xl text-brand-600">{item.finalScore.toFixed(3)}</p>
        </div>
      </div>

      <button onClick={() => setOpen(!open)} className="text-sm text-brand-600 font-semibold mt-4 hover:underline">
        {open ? "Sembunyikan rincian ▴" : "Lihat rincian perhitungan ▾"}
      </button>

      {open && (
        <div className="mt-4 space-y-2.5 bg-stone-50 rounded-2xl p-4">
          {item.breakdown.map((b, i) => {
            const crit = criteria.find((c) => c.key === b.key)!;
            const rawVal = (item as never as Record<string, number>)[b.key];
            return (
              <div key={b.key}>
                <div className="flex justify-between text-xs text-stone-500 mb-1">
                  <span>
                    {crit.code} {crit.name} — nilai: {crit.key === "price" ? formatRupiah(rawVal) : rawVal}, normalisasi{" "}
                    {b.norm.toFixed(2)}, bobot {(b.weight * 100).toFixed(0)}%
                  </span>
                  <span className="font-semibold text-stone-600">{b.contrib.toFixed(3)}</span>
                </div>
                <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${BAR_COLORS[i % BAR_COLORS.length]}`}
                    style={{ width: `${Math.min(b.contrib * 100, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function HasilRekomendasi() {
  const navigate = useNavigate();
  const { skinType, results, reset } = useConsultStore();
  const { criteria } = useAdminStore();

  useEffect(() => {
    if (!skinType || !results) navigate("/konsultasi");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skinType, results]);

  if (!results) return null;

  return (
    <ConsultShell
      step={4}
      title="4. Hasil Rekomendasi untukmu"
      subtitle={`Ranking dihitung dengan metode SAW berdasarkan ${criteria.length} kriteria sesuai bobot yang kamu atur.`}
    >
      <div className="space-y-4">
        {results.map((item, i) => (
          <ResultCard key={item.id} item={item} idx={i} />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mt-10 bg-brand-50 rounded-3xl p-6">
        <p className="text-sm text-stone-600">Ingin coba kombinasi prioritas lain? Sesuaikan kembali bobotnya.</p>
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/konsultasi/bobot")}
            className="bg-white border-2 border-brand-300 text-brand-600 font-semibold px-5 py-2.5 rounded-full hover:bg-brand-50"
          >
            ← Ubah Bobot
          </button>
          <button
            onClick={() => {
              reset();
              navigate("/konsultasi");
            }}
            className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-5 py-2.5 rounded-full shadow-[0_10px_30px_-10px_rgba(240,77,110,0.35)]"
          >
            Mulai Ulang
          </button>
        </div>
      </div>
    </ConsultShell>
  );
}
