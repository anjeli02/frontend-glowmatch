import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ConsultShell from "../../component/ConsultShell";
import Button from "../../component/ui/Button";
import { useConsultStore } from "../../store/useConsultStore";
import { useAdminStore } from "../../store/useAdminStore";
import { calculateSAW } from "../../lib/saw";
import { uid } from "../../lib/uid";

export default function KonsultasiBobot() {
  const navigate = useNavigate();
  const { skinType, weights, setWeight, setResults } = useConsultStore();
  const { criteria, products, addHistory } = useAdminStore();
  const consultState = useConsultStore();

  useEffect(() => {
    if (!skinType) navigate("/konsultasi");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skinType]);

  const total = Object.values(weights).reduce((a, b) => a + Number(b), 0);

  const handleSubmit = () => {
    const pool = products.filter((p) => p.skinTypes.includes(skinType!));
    const items = pool.length ? pool : products;
    const criteriaList = criteria.map((c) => ({ key: c.key, type: c.type, weight: weights[c.key] }));
    const results = calculateSAW(items, criteriaList);
    setResults(results);

    addHistory({
      id: uid("h"),
      date: new Date().toISOString(),
      skinType: skinType || "-",
      gender: consultState.gender,
      concerns: consultState.concerns,
      weights: { ...weights },
      topResult: results[0] ? `${results[0].brand} ${results[0].name}` : "-",
      topScore: results[0] ? results[0].finalScore : 0,
    });

    navigate("/konsultasi/hasil");
  };

  return (
    <ConsultShell
      step={3}
      title="3. Atur Bobot Prioritas"
      subtitle="Geser slider sesuai seberapa penting kriteria itu untukmu. Ini langsung memengaruhi perhitungan SAW."
    >
      <div className="bg-brand-50 rounded-2xl p-4 mb-6 flex items-center justify-between">
        <p className="text-sm text-stone-600">Total bobot saat ini (akan dinormalisasi otomatis oleh sistem)</p>
        <span className="font-display font-bold text-brand-600 text-lg">{total}%</span>
      </div>

      <div className="space-y-6 mb-10">
        {criteria.map((c) => (
          <div key={c.key}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-semibold text-stone-700">
                {c.code} &middot; {c.name}{" "}
                <span className="text-stone-400 font-normal">({c.type === "benefit" ? "Benefit ↑" : "Cost ↓"})</span>
              </span>
              <span className="font-display font-bold text-brand-600">{weights[c.key]}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={weights[c.key]}
              onChange={(e) => setWeight(c.key, Number(e.target.value))}
              className="w-full"
            />
            <p className="text-xs text-stone-400 mt-1">{c.desc}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-between">
        <button onClick={() => navigate("/konsultasi/budget")} className="text-stone-500 hover:text-brand-500 font-semibold px-5 py-3.5">
          ← Kembali
        </button>
        <Button tittle="Lihat Hasil Rekomendasi →" onClick={handleSubmit} />
      </div>
    </ConsultShell>
  );
}
