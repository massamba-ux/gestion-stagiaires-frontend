export interface Stagiaire {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  dateDebut: string; // format ISO
  dateFin: string;   // format ISO
  contrats?: any[];  // ids ou objets simplifiés
  serviceId?: number;
  chefServiceId?: number;
}
