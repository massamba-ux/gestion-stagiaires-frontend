export interface BilanFinal {
  id: number;
  stagiaireId: number;      // lien avec le stagiaire
  moyenneQualite: number;
  moyenneAutonomie: number;
  moyenneEspritEquipe: number;
  commentaireGlobal?: string;
  valideChefService: boolean;
  valideChefDepartement: boolean;
}
