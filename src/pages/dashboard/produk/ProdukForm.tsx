import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../../component/ui/Button";
import InputText from "../../../component/ui/InputText";
import SelectInput from "../../../component/ui/SelectInput";
import { useAdminStore } from "../../../store/useAdminStore";
import { SKIN_TYPES } from "../../../data/skincareData";
import type { Product, SkinTypeId } from "../../../types/skincare";
import { useForm } from "react-hook-form";
import { uid } from "../../../lib/uid";

const CATEGORY_OPTIONS = ["Pembersih", "Toner", "Pelembap", "Treatment", "Sunscreen"].map((c) => ({ value: c, label: c }));

type FormValues = {
  brand: string;
  name: string;
  tagline: string;
  category: string;
  image: string;
  price: number;
  effectiveness: number;
  rating: number;
  natural: number;
  easeOfUse: number;
};

export default function ProductForm({ existing }: { existing?: Product }) {
  const navigate = useNavigate();
  const { addProduct, updateProduct } = useAdminStore();
  const [skinTypes, setSkinTypes] = useState<SkinTypeId[]>(existing?.skinTypes ?? ["kombinasi"]);

  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: existing ?? {
      brand: "",
      name: "",
      tagline: "",
      category: "Pelembap",
      image: "🧴",
      price: 50000,
      effectiveness: 70,
      rating: 4.0,
      natural: 50,
      easeOfUse: 70,
    },
  });

  const toggleSkin = (id: SkinTypeId) => {
    setSkinTypes((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const onSubmit = (data: FormValues) => {
    const payload: Product = {
      id: existing?.id ?? uid("p"),
      brand: data.brand || "Brand",
      name: data.name || "Produk Baru",
      tagline: data.tagline,
      category: data.category,
      image: data.image || "🧴",
      skinTypes: skinTypes.length ? skinTypes : ["kombinasi"],
      price: Number(data.price) || 0,
      effectiveness: Number(data.effectiveness) || 0,
      rating: Number(data.rating) || 0,
      natural: Number(data.natural) || 0,
      easeOfUse: Number(data.easeOfUse) || 0,
    };
    if (existing) updateProduct(payload);
    else addProduct(payload);
    navigate("/dashboard/produk");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-1">
      <div className="grid grid-cols-2 gap-4">
        <InputText label="Brand" nama="brand" register={register} />
        <InputText label="Nama Produk" nama="name" register={register} />
      </div>
      <InputText label="Tagline singkat" nama="tagline" register={register} />
      <div className="grid grid-cols-2 gap-4">
        <SelectInput label="Kategori" nama="category" register={register} options={CATEGORY_OPTIONS} />
        <InputText label="Emoji ikon (contoh: 🧴)" nama="image" register={register} />
      </div>

      <div className="mb-3">
        <p className="text-sm font-medium text-stone-700 mb-2">Jenis kulit cocok</p>
        <div className="flex flex-wrap gap-2">
          {SKIN_TYPES.map((s) => (
            <button
              type="button"
              key={s.id}
              onClick={() => toggleSkin(s.id)}
              className={`px-3 py-1.5 rounded-full border-2 text-xs font-medium transition ${
                skinTypes.includes(s.id) ? "border-brand-400 bg-brand-50 text-brand-600" : "border-stone-200 text-stone-500"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputText label="Harga (Rp) — C1 Cost" nama="price" register={register} />
        <InputText label="Efektivitas 0-100 — C2 Benefit" nama="effectiveness" register={register} />
        <InputText label="Rating 1-5 — C3 Benefit" nama="rating" register={register} />
        <InputText label="Bahan Alami % — C4 Benefit" nama="natural" register={register} />
        <InputText label="Kemudahan Pakai 0-100 — C5 Benefit" nama="easeOfUse" register={register} />
      </div>

      <div className="flex gap-3 pt-3">
        <Button tittle={existing ? "Simpan Perubahan" : "Tambah Produk"} type="submit" />
        <button
          type="button"
          onClick={() => navigate("/dashboard/produk")}
          className="px-6 py-3 rounded-full text-stone-500 font-semibold hover:bg-stone-100"
        >
          Batal
        </button>
      </div>
    </form>
  );
}
