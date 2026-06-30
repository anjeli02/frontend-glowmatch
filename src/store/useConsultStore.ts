import { create } from "zustand";
import type { ConsultationProfile, SawResult, WeightMap } from "../types/skincare";
import { CRITERIA } from "../data/skincareData";

const defaultWeights: WeightMap = CRITERIA.reduce((acc, c) => {
  acc[c.key] = c.defaultWeight;
  return acc;
}, {} as WeightMap);

interface ConsultState extends ConsultationProfile {
  results: SawResult[] | null;
  setSkinType: (id: ConsultationProfile["skinType"]) => void;
  setGender: (g: ConsultationProfile["gender"]) => void;
  setAge: (a: string) => void;
  toggleConcern: (c: string) => void;
  setBudgetMax: (n: number) => void;
  setWeight: (key: keyof WeightMap, value: number) => void;
  setResults: (r: SawResult[]) => void;
  reset: () => void;
}

export const useConsultStore = create<ConsultState>((set, get) => ({
  skinType: null,
  gender: null,
  age: "",
  concerns: [],
  budgetMax: 300000,
  weights: { ...defaultWeights },
  results: null,

  setSkinType: (id) => set({ skinType: id }),
  setGender: (g) => set({ gender: g }),
  setAge: (a) => set({ age: a }),
  toggleConcern: (c) => {
    const concerns = get().concerns;
    set({ concerns: concerns.includes(c) ? concerns.filter((x) => x !== c) : [...concerns, c] });
  },
  setBudgetMax: (n) => set({ budgetMax: n }),
  setWeight: (key, value) => set({ weights: { ...get().weights, [key]: value } }),
  setResults: (r) => set({ results: r }),
  reset: () =>
    set({
      skinType: null,
      gender: null,
      age: "",
      concerns: [],
      budgetMax: 300000,
      weights: { ...defaultWeights },
      results: null,
    }),
}));
