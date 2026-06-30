import { Link } from "react-router-dom";
import { useAdminStore } from "../../../store/useAdminStore";
import { formatRupiah } from "../../../data/skincareData";

export default function ProdukIndex() {
  const { products, deleteProduct } = useAdminStore();

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-stone-800">Produk Skincare</h1>
          <p className="text-sm text-stone-500">{products.length} produk terdaftar</p>
        </div>
        <Link
          to="/dashboard/produk/create"
          className="bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-[0_10px_30px_-10px_rgba(240,77,110,0.35)]"
        >
          + Tambah Produk
        </Link>
      </div>

      <div className="bg-white rounded-3xl border border-rose-50 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-stone-400 border-b border-stone-100">
              <th className="px-5 py-3">Produk</th>
              <th className="px-5 py-3">Kategori</th>
              <th className="px-5 py-3">Harga (C1)</th>
              <th className="px-5 py-3">Efekt. (C2)</th>
              <th className="px-5 py-3">Rating (C3)</th>
              <th className="px-5 py-3">Alami (C4)</th>
              <th className="px-5 py-3">Mudah (C5)</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-stone-50 hover:bg-rose-50/40">
                <td className="px-5 py-3">
                  <span className="mr-1">{p.image}</span>
                  <span className="font-semibold text-stone-700">{p.brand}</span> {p.name}
                </td>
                <td className="px-5 py-3 text-stone-500">{p.category}</td>
                <td className="px-5 py-3">{formatRupiah(p.price)}</td>
                <td className="px-5 py-3">{p.effectiveness}</td>
                <td className="px-5 py-3">{p.rating}</td>
                <td className="px-5 py-3">{p.natural}%</td>
                <td className="px-5 py-3">{p.easeOfUse}</td>
                <td className="px-5 py-3 text-right whitespace-nowrap">
                  <Link to={`/dashboard/produk/edit/${p.id}`} className="text-brand-500 hover:underline mr-3">
                    Edit
                  </Link>
                  <button
                    onClick={() => confirm("Hapus produk ini?") && deleteProduct(p.id)}
                    className="text-stone-400 hover:text-rose-600 hover:underline"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
