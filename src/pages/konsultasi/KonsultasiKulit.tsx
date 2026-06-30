import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ConsultShell from "../../component/ConsultShell";
import Button from "../../component/ui/Button";
import { SKIN_TYPES } from "../../data/skincareData";
import { useConsultStore } from "../../store/useConsultStore";
import type { SkinTypeId } from "../../types/skincare";

const AGE_RANGES = ["< 18 tahun", "18 - 24 tahun", "25 - 34 tahun", "35 - 44 tahun", "45+ tahun"];

export default function KonsultasiKulit() {
  const navigate = useNavigate();
  const { skinType, gender, age, setSkinType, setGender, setAge } = useConsultStore();

  useEffect(() => {
    if (!age) setAge(AGE_RANGES[1]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const canNext = Boolean(skinType && gender);

  return (
    <ConsultShell
      step={1}
      title="1. Informasi Kulitmu"
      subtitle="Pilih informasi di bawah ini sesuai kondisi kulitmu saat ini."
    >
      <h3 className="font-semibold text-stone-700 mb-3">Jenis Kulit</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {SKIN_TYPES.map((s) => (
          <button
            key={s.id}
            onClick={() => setSkinType(s.id as SkinTypeId)}
            className={`text-left border-2 rounded-2xl p-4 transition ${
              skinType === s.id ? "border-brand-400 bg-brand-50" : "border-stone-200 hover:border-brand-200 bg-white"
            }`}
          >
            <div className="text-2xl mb-2">{s.icon}</div>
            <p className="font-semibold text-stone-800">{s.label}</p>
            <p className="text-xs text-stone-500 mt-1">{s.desc}</p>
          </button>
        ))}
      </div>

      <h3 className="font-semibold text-stone-700 mb-3">Jenis Kelamin</h3>
      <div className="grid grid-cols-2 gap-3 mb-8 max-w-md">
        {(["Perempuan", "Laki-laki"] as const).map((g) => (
          <button
            key={g}
            onClick={() => setGender(g)}
            className={`flex items-center gap-2 justify-center border-2 rounded-2xl px-4 py-3.5 font-medium transition ${
              gender === g ? "border-brand-400 bg-brand-50 text-brand-600" : "border-stone-200 bg-white text-stone-600 hover:border-brand-200"
            }`}
          >
            {g === "Perempuan" ? "♀" : "♂"} {g}
          </button>
        ))}
      </div>

      <h3 className="font-semibold text-stone-700 mb-3">Usia</h3>
      <select
        value={age}
        onChange={(e) => setAge(e.target.value)}
        className="w-full max-w-md border-2 border-stone-200 rounded-2xl px-4 py-3.5 mb-10 text-stone-700 focus:border-brand-400 focus:outline-none"
      >
        {AGE_RANGES.map((a) => (
          <option key={a}>{a}</option>
        ))}
      </select>

      <div className="flex justify-end">
        <Button
          tittle="Selanjutnya: Budget & Keluhan →"
          onClick={() => canNext && navigate("/konsultasi/budget")}
          className={!canNext ? "opacity-40 cursor-not-allowed pointer-events-none" : ""}
        />
      </div>
    </ConsultShell>
  );
}
