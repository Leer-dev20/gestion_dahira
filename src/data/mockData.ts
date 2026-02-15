import { Member } from "@/types/member";

export const cellsData = [
  {
    id: 1,
    name: "Dahira Khidmatoul Khadim Bourgogne",
    shortName: "Bourgogne",
    description: "Cellule N°1 — Quartier Bourgogne",
    color: "from-primary to-emerald-light",
  },
  {
    id: 2,
    name: "Dahira Khidmatoul Khadim Oulfa",
    shortName: "Oulfa",
    description: "Cellule N°2 — Quartier Oulfa",
    color: "from-emerald-light to-primary",
  },
  {
    id: 3,
    name: "Dahira Khidmatoul Khadim Sidi Maarouf",
    shortName: "Sidi Maarouf",
    description: "Cellule N°3 — Quartier Sidi Maarouf",
    color: "from-primary to-emerald-deep",
  },
];

export const initialMembers: Member[] = [
  { id: "1", cellId: 1, firstName: "Moussa", lastName: "Diop", phone: "+212 6 12 34 56 78", email: "moussa.diop@email.com", address: "Rue 12, Bourgogne", joinDate: "2023-01-15", role: "Président" },
  { id: "2", cellId: 1, firstName: "Aminata", lastName: "Fall", phone: "+212 6 23 45 67 89", email: "aminata.fall@email.com", address: "Bd Zerktouni, Bourgogne", joinDate: "2023-03-20", role: "Secrétaire" },
  { id: "3", cellId: 1, firstName: "Ibrahima", lastName: "Ndiaye", phone: "+212 6 34 56 78 90", email: "", address: "Rue 8, Bourgogne", joinDate: "2023-06-10", role: "Membre" },
  { id: "4", cellId: 2, firstName: "Fatou", lastName: "Sow", phone: "+212 6 45 67 89 01", email: "fatou.sow@email.com", address: "Hay Oulfa, Casablanca", joinDate: "2023-02-14", role: "Présidente" },
  { id: "5", cellId: 2, firstName: "Cheikh", lastName: "Mbaye", phone: "+212 6 56 78 90 12", email: "", address: "Oulfa Centre", joinDate: "2023-05-08", role: "Trésorier" },
  { id: "6", cellId: 2, firstName: "Aïssatou", lastName: "Ba", phone: "+212 6 67 89 01 23", email: "aissatou.ba@email.com", address: "Oulfa Est", joinDate: "2024-01-20", role: "Membre" },
  { id: "7", cellId: 3, firstName: "Ousmane", lastName: "Diallo", phone: "+212 6 78 90 12 34", email: "ousmane.d@email.com", address: "Sidi Maarouf, Lot 45", joinDate: "2023-04-12", role: "Président" },
  { id: "8", cellId: 3, firstName: "Mariama", lastName: "Kane", phone: "+212 6 89 01 23 45", email: "", address: "Sidi Maarouf Centre", joinDate: "2023-08-30", role: "Membre" },
  { id: "9", cellId: 3, firstName: "Abdoulaye", lastName: "Sy", phone: "+212 6 90 12 34 56", email: "abdoulaye.sy@email.com", address: "Sidi Maarouf Nord", joinDate: "2024-02-10", role: "Secrétaire" },
];
