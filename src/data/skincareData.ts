import type { Criteria, SkinType, Product } from "../types/skincare";

export const CRITERIA: Criteria[] = [
  { code: "C1", key: "price", name: "Harga", type: "cost", defaultWeight: 25, unit: "Rp", desc: "Semakin murah semakin baik" },
  { code: "C2", key: "effectiveness", name: "Efektivitas", type: "benefit", defaultWeight: 25, unit: "skor", desc: "Semakin tinggi semakin baik" },
  { code: "C3", key: "rating", name: "Rating Pengguna", type: "benefit", defaultWeight: 20, unit: "/5", desc: "Semakin tinggi semakin baik" },
  { code: "C4", key: "natural", name: "Bahan Alami", type: "benefit", defaultWeight: 15, unit: "%", desc: "Semakin tinggi semakin baik" },
  { code: "C5", key: "easeOfUse", name: "Kemudahan Pemakaian", type: "benefit", defaultWeight: 15, unit: "skor", desc: "Semakin tinggi semakin baik" },
];

export const SKIN_TYPES: SkinType[] = [
  { id: "berminyak", label: "Berminyak", icon: "💧", desc: "Kulit terlihat mengkilap, terutama di area T-zone" },
  { id: "kering", label: "Kering", icon: "🌵", desc: "Kulit terasa kering, kasar, atau mudah mengelupas" },
  { id: "kombinasi", label: "Kombinasi", icon: "🌗", desc: "Area T-zone berminyak, area lain cenderung kering" },
  { id: "sensitif", label: "Sensitif", icon: "🌿", desc: "Kulit mudah merah, gatal, atau iritasi" },
];

export const SKIN_CONCERNS = [
  "Jerawat", "Bekas Jerawat", "Pori-pori Besar", "Kusam",
  "Garis Halus", "Flek Hitam", "Kemerahan", "Tekstur Tidak Rata",
];

export const INITIAL_PRODUCTS: Product[] = [
  { id: "p1", brand: "La Roche-Posay", name: "Effaclar Duo+", category: "Pelembap", tagline: "Ahli untuk kulit berjerawat & berminyak", image: "🧴", skinTypes: ["berminyak", "kombinasi"], price: 285000, effectiveness: 92, rating: 4.8, natural: 40, easeOfUse: 85 },
  { id: "p2", brand: "Cetaphil", name: "Gentle Skin Cleanser", category: "Pembersih", tagline: "Lembut untuk semua jenis kulit", image: "🧼", skinTypes: ["kering", "sensitif", "kombinasi"], price: 120000, effectiveness: 80, rating: 4.7, natural: 35, easeOfUse: 95 },
  { id: "p3", brand: "Wardah", name: "Acnederm Acne Spot Cream", category: "Treatment", tagline: "Solusi terjangkau untuk jerawat", image: "✨", skinTypes: ["berminyak", "kombinasi"], price: 35000, effectiveness: 78, rating: 4.5, natural: 55, easeOfUse: 88 },
  { id: "p4", brand: "Some By Mi", name: "AHA BHA PHA 30 Days Miracle Toner", category: "Toner", tagline: "Eksfoliasi lembut, kulit lebih halus", image: "💦", skinTypes: ["berminyak", "kombinasi", "kering"], price: 195000, effectiveness: 88, rating: 4.6, natural: 65, easeOfUse: 80 },
  { id: "p5", brand: "Wardah", name: "Hydra Rose Gel", category: "Pelembap", tagline: "Hidrasi ringan beraroma mawar", image: "🌹", skinTypes: ["kering", "sensitif"], price: 45000, effectiveness: 75, rating: 4.4, natural: 60, easeOfUse: 90 },
  { id: "p6", brand: "Cetaphil", name: "Moisturizing Cream", category: "Pelembap", tagline: "Nutrisi intensif kulit kering", image: "🫧", skinTypes: ["kering", "sensitif"], price: 165000, effectiveness: 85, rating: 4.7, natural: 30, easeOfUse: 92 },
  { id: "p7", brand: "Some By Mi", name: "Snail Truecica Miracle Repair Cream", category: "Pelembap", tagline: "Menenangkan kulit iritasi", image: "🐌", skinTypes: ["sensitif", "kombinasi"], price: 175000, effectiveness: 90, rating: 4.8, natural: 70, easeOfUse: 82 },
  { id: "p8", brand: "La Roche-Posay", name: "Toleriane Dermallergo Cream", category: "Pelembap", tagline: "Diformulasikan untuk kulit sangat sensitif", image: "🛡️", skinTypes: ["sensitif", "kering"], price: 320000, effectiveness: 89, rating: 4.6, natural: 35, easeOfUse: 87 },
];

export function formatRupiah(n: number) {
  return "Rp" + Number(n).toLocaleString("id-ID");
}
