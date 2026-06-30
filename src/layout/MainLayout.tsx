import { Outlet } from "react-router-dom";
import Header from "../component/Header";

export default function MainLayout() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1">
                <Outlet />
            </main>

            <footer className="bg-white border-t border-rose-100 mt-10">
                <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8 text-sm">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-xl">🌸</span>
                            <span className="font-display font-bold text-brand-600">GlowMatch</span>
                        </div>
                        <p className="text-stone-500">
                            SaaS rekomendasi skincare berbasis SPK (Sistem Pendukung Keputusan) dengan
                            metode SAW — temukan produk yang paling cocok untuk kulitmu.
                        </p>
                    </div>
                    <div>
                        <p className="font-semibold text-stone-700 mb-2">Metode</p>
                        <p className="text-stone-500">
                            Simple Additive Weighting (SAW): normalisasi nilai tiap kriteria, dikalikan
                            bobot preferensimu, lalu diranking dari skor tertinggi.
                        </p>
                    </div>
                    <div>
                        <p className="font-semibold text-stone-700 mb-2">Kriteria Penilaian</p>
                        <ul className="text-stone-500 space-y-1">
                            <li>C1 Harga (Cost) &middot; C2 Efektivitas (Benefit)</li>
                            <li>C3 Rating (Benefit) &middot; C4 Bahan Alami (Benefit)</li>
                            <li>C5 Kemudahan Pemakaian (Benefit)</li>
                        </ul>
                    </div>
                </div>
                <p className="text-center text-stone-400 text-xs pb-6">
                    &copy; 2026 GlowMatch. Dibuat untuk demo SPK skincare.
                </p>
            </footer>
        </div>
    );
}
