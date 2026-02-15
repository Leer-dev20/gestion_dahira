export interface Cotisation {
  id: string;
  memberId: string;
  cellId: number;
  month: number; // 1-12 (mois)
  year: number;
  amount: number;
  paid: boolean;
  paidDate?: string;
  notes?: string;
}

export const MONTHLY_AMOUNT = 100; // Montant mensuel en DH

export const MONTHS_FR = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];
