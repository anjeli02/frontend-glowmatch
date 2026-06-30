import { useState } from "react";
import { SKIN_TYPES } from "../data/skincareData";
import { formatRupiah } from "../data/skincareData";
import { useAdminStore } from "../store/useAdminStore";
import type { SkinTypeId } from "../types/skincare";

export default function Katalog() {
  const { products } = useAdminStore();
  const [filter, setFilter] = useState<SkinTypeId | "semua">("semua");

  const filtered = filter === "semua" ? products : products.filter((p) => p.skinTypes.includes(filter));

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-stone-800 mb-2">Katalog Skincare</h1>
        <p className="text-stone-500">Semua produk yang dianalisis oleh sistem rekomendasi GlowMatch.</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setFilter("semua")}
          className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition ${
            filter === "semua" ? "border-brand-400 bg-brand-50 text-brand-600" : "border-stone-200 text-stone-500"
          }`}
        >
          Semua
        </button>
        {SKIN_TYPES.map((s) => (
          <button
            key={s.id}
            onClick={() => setFilter(s.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition ${
              filter === s.id ? "border-brand-400 bg-brand-50 text-brand-600" : "border-stone-200 text-stone-500"
            }`}
          >
            {s.icon} {s.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((p) => (
          <div key={p.id} className="bg-white rounded-3xl border border-rose-50 shadow-sm p-5 hover:shadow-[0_10px_30px_-10px_rgba(240,77,110,0.25)] transition">
            <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center text-2xl mb-3">{p.image}</div>
            <p className="text-xs text-brand-500 font-semibold">{p.brand}</p>
            <h3 className="font-display font-bold text-stone-800">{p.name}</h3>
            <p className="text-sm text-stone-500 mb-3">{p.tagline}</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {p.skinTypes.map((s) => (
                <span key={s} className="text-[11px] bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full">
                  {SKIN_TYPES.find((x) => x.id === s)?.label || s}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-display font-bold text-stone-800">{formatRupiah(p.price)}</span>
              <span className="text-amber-500">★ {p.rating}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
