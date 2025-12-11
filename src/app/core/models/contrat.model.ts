export interface Contrat {
  id: number;
  stagiaireId: number;   // lien avec le stagiaire
  type: string;          // ex: "Stage", "CDD", etc.
  dateDebut: string;
  dateFin: string;
  servicesIds?: number[]; // affectation à plusieurs services
}
