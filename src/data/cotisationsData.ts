import { Cotisation } from "@/types/cotisation";

// Génère des données de paiement fictives pour 2025 et 2026
export const initialCotisations: Cotisation[] = [
  // Membre 1 – Moussa Diop (cellule 1) - payé Jan‑Déc 2025, Jan 2026
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `cot-1-2025-${i + 1}`,
    memberId: "1",
    cellId: 1,
    month: i + 1,
    year: 2025,
    amount: 100,
    paid: true,
    paidDate: `2025-${String(i + 1).padStart(2, "0")}-05`,
  })),
  { id: "cot-1-2026-1", memberId: "1", cellId: 1, month: 1, year: 2026, amount: 100, paid: true, paidDate: "2026-01-08" },
  { id: "cot-1-2026-2", memberId: "1", cellId: 1, month: 2, year: 2026, amount: 100, paid: false },

  // Membre 2 – Aminata Fall (cellule 1) - payé Jan‑Oct 2025
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `cot-2-2025-${i + 1}`,
    memberId: "2",
    cellId: 1,
    month: i + 1,
    year: 2025,
    amount: 100,
    paid: true,
    paidDate: `2025-${String(i + 1).padStart(2, "0")}-10`,
  })),
  { id: "cot-2-2025-11", memberId: "2", cellId: 1, month: 11, year: 2025, amount: 100, paid: false },
  { id: "cot-2-2025-12", memberId: "2", cellId: 1, month: 12, year: 2025, amount: 100, paid: false },
  { id: "cot-2-2026-1", memberId: "2", cellId: 1, month: 1, year: 2026, amount: 100, paid: false },
  { id: "cot-2-2026-2", memberId: "2", cellId: 1, month: 2, year: 2026, amount: 100, paid: false },

  // Membre 3 – Ibrahima Ndiaye (cellule 1)
  ...Array.from({ length: 8 }, (_, i) => ({
    id: `cot-3-2025-${i + 1}`,
    memberId: "3",
    cellId: 1,
    month: i + 1,
    year: 2025,
    amount: 100,
    paid: true,
    paidDate: `2025-${String(i + 1).padStart(2, "0")}-15`,
  })),

  // Membre 4 – Fatou Sow (cellule 2) - tout payé 2025
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `cot-4-2025-${i + 1}`,
    memberId: "4",
    cellId: 2,
    month: i + 1,
    year: 2025,
    amount: 100,
    paid: true,
    paidDate: `2025-${String(i + 1).padStart(2, "0")}-03`,
  })),
  { id: "cot-4-2026-1", memberId: "4", cellId: 2, month: 1, year: 2026, amount: 100, paid: true, paidDate: "2026-01-05" },
  { id: "cot-4-2026-2", memberId: "4", cellId: 2, month: 2, year: 2026, amount: 100, paid: true, paidDate: "2026-02-04" },

  // Membre 5 – Cheikh Mbaye (cellule 2)
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `cot-5-2025-${i + 1}`,
    memberId: "5",
    cellId: 2,
    month: i + 1,
    year: 2025,
    amount: 100,
    paid: true,
    paidDate: `2025-${String(i + 1).padStart(2, "0")}-12`,
  })),

  // Membre 7 – Ousmane Diallo (cellule 3)
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `cot-7-2025-${i + 1}`,
    memberId: "7",
    cellId: 3,
    month: i + 1,
    year: 2025,
    amount: 100,
    paid: true,
    paidDate: `2025-${String(i + 1).padStart(2, "0")}-01`,
  })),
  { id: "cot-7-2026-1", memberId: "7", cellId: 3, month: 1, year: 2026, amount: 100, paid: true, paidDate: "2026-01-02" },
  { id: "cot-7-2026-2", memberId: "7", cellId: 3, month: 2, year: 2026, amount: 100, paid: true, paidDate: "2026-02-03" },
];
