export type CriteriaType = "benefit" | "cost";

export type Criteria = {
  code: string;
  key: "price" | "effectiveness" | "rating" | "natural" | "easeOfUse";
  name: string;
  type: CriteriaType;
  defaultWeight: number;
  unit: string;
  desc: string;
};

export type SkinTypeId = "berminyak" | "kering" | "kombinasi" | "sensitif";

export type SkinType = {
  id: SkinTypeId;
  label: string;
  icon: string;
  desc: string;
};

export type Product = {
  id: string;
  brand: string;
  name: string;
  category: string;
  tagline: string;
  image: string;
  skinTypes: SkinTypeId[];
  price: number;
  effectiveness: number;
  rating: number;
  natural: number;
  easeOfUse: number;
};

export type WeightMap = Record<Criteria["key"], number>;

export type SawBreakdownItem = {
  key: Criteria["key"];
  norm: number;
  weight: number;
  contrib: number;
};

export type SawResult = Product & {
  finalScore: number;
  rank: number;
  breakdown: SawBreakdownItem[];
};

export type ConsultationProfile = {
  skinType: SkinTypeId | null;
  gender: "Perempuan" | "Laki-laki" | null;
  age: string;
  concerns: string[];
  budgetMax: number;
  weights: WeightMap;
};

export type HistoryEntry = {
  id: string;
  date: string;
  skinType: SkinTypeId | string;
  gender: string | null;
  concerns: string[];
  weights: WeightMap;
  topResult: string;
  topScore: number;
};
