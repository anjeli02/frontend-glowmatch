import type { ReactNode } from "react";
import Stepper from "./ui/stepper";

interface ConsultShellProps {
  step: number;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function ConsultShell({ step, title, subtitle, children }: ConsultShellProps) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-[280px_1fr] gap-12">
      <aside className="hidden lg:block">
        <div className="bg-linear-to-b from-brand-50 to-peach-50 rounded-3xl p-6 sticky top-24">
          <div className="text-5xl mb-4">🧴✨</div>
          <h3 className="font-display font-bold text-lg text-stone-800 mb-2">Konsultasi Kulitmu</h3>
          <p className="text-sm text-stone-500 mb-6">
            Jawab beberapa pertanyaan, dan sistem kami akan menghitung skor SAW untuk menemukan
            skincare paling cocok untukmu.
          </p>
          <div className="space-y-4 text-sm">
            <div className="flex gap-3">
              <span className="text-brand-500 font-bold">1</span>
              <div>
                <p className="font-semibold text-stone-700">Isi data kulitmu</p>
                <p className="text-stone-400">Jenis kulit, budget, keluhan</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-brand-500 font-bold">2</span>
              <div>
                <p className="font-semibold text-stone-700">Atur prioritas</p>
                <p className="text-stone-400">Bobot harga, efektivitas, dst</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-brand-500 font-bold">3</span>
              <div>
                <p className="font-semibold text-stone-700">Lihat hasil SAW</p>
                <p className="text-stone-400">Ranking produk terbaik untukmu</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
      <section>
        <Stepper active={step} />
        <h1 className="font-display text-2xl md:text-3xl font-bold text-stone-800 mb-1">{title}</h1>
        <p className="text-stone-500 mb-8">{subtitle}</p>
        {children}
      </section>
    </div>
  );
}
