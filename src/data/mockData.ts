export interface Chantier {
  id: string;
  nom: string;
  client: string;
  statut: 'En cours' | 'En attente' | 'Terminé' | 'Validé';
  avancement: number;
  dateDebut: string;
  dateFin: string;
  adresse: string;
  dernierePhoto: string;
  dernierCommentaire: string;
  budget: number;
  equipe: string[];
}

export interface StatsData {
  chantiersActifs: number;
  chantiersTermines: number;
  clientsSatisfaits: number;
  budgetTotal: number;
}

export const statsData: StatsData = {
  chantiersActifs: 15,
  chantiersTermines: 87,
  clientsSatisfaits: 142,
  budgetTotal: 2450000
};

export const chantiers: Chantier[] = [
  {
    id: '1',
    nom: 'Rénovation Villa Moderne',
    client: 'Famille Dubois',
    statut: 'En cours',
    avancement: 75,
    dateDebut: '2024-01-15',
    dateFin: '2024-03-30',
    adresse: '45 Avenue des Chênes, Lyon',
    dernierePhoto: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&w=800&q=80',
    dernierCommentaire: 'Installation des fenêtres terminée, début peinture intérieure',
    budget: 180000,
    equipe: ['Marc Durand', 'Sophie Martin', 'Jean Petit']
  },
  {
    id: '2',
    nom: 'Construction Maison Écologique',
    client: 'SCI GreenHome',
    statut: 'En cours',
    avancement: 45,
    dateDebut: '2024-02-01',
    dateFin: '2024-06-15',
    adresse: '12 Route de la Forêt, Grenoble',
    dernierePhoto: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&w=800&q=80',
    dernierCommentaire: 'Fondations coulées, montage ossature bois en cours',
    budget: 320000,
    equipe: ['Pierre Moreau', 'Julie Rousseau', 'Antoine Leroy']
  },
  {
    id: '3',
    nom: 'Réhabilitation Immeuble Historique',
    client: 'Ville de Bordeaux',
    statut: 'En attente',
    avancement: 25,
    dateDebut: '2024-03-01',
    dateFin: '2024-08-30',
    adresse: '28 Place du Patrimoine, Bordeaux',
    dernierePhoto: 'https://images.unsplash.com/photo-1590402494756-250c06c72f5b?ixlib=rb-4.0.3&w=800&q=80',
    dernierCommentaire: 'En attente validation architecte des Bâtiments de France',
    budget: 750000,
    equipe: ['Laurent Bernard', 'Marie Lefebvre', 'Thomas Garcia']
  },
  {
    id: '4',
    nom: 'Extension Bureau Design',
    client: 'Tech Solutions SARL',
    statut: 'Validé',
    avancement: 100,
    dateDebut: '2023-11-01',
    dateFin: '2024-01-15',
    adresse: '67 Zone Industrielle, Toulouse',
    dernierePhoto: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&w=800&q=80',
    dernierCommentaire: 'Projet livré et validé par le client. Satisfaction totale.',
    budget: 95000,
    equipe: ['Nicolas Silva', 'Emma Dubois', 'Alex Martin']
  },
  {
    id: '5',
    nom: 'Aménagement Restaurant Gastronomique',
    client: 'Le Gourmet de Paris',
    statut: 'En cours',
    avancement: 60,
    dateDebut: '2024-02-15',
    dateFin: '2024-04-30',
    adresse: '15 Rue de la Paix, Paris 8e',
    dernierePhoto: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&w=800&q=80',
    dernierCommentaire: 'Cuisine professionnelle installée, finitions salle en cours',
    budget: 125000,
    equipe: ['François Roux', 'Céline Blanchard', 'Victor Hugo']
  },
  {
    id: '6',
    nom: 'Rénovation Appartement Haussmannien',
    client: 'M. et Mme Leclerc',
    statut: 'Terminé',
    avancement: 100,
    dateDebut: '2023-10-01',
    dateFin: '2024-01-30',
    adresse: '123 Boulevard Saint-Germain, Paris 6e',
    dernierePhoto: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&w=800&q=80',
    dernierCommentaire: 'Rénovation complète terminée. En attente validation client.',
    budget: 280000,
    equipe: ['Isabelle Moreau', 'Julien Lambert', 'Sarah Bonnet']
  }
];

export const avancementData = [
  { mois: 'Oct', chantiers: 12, budget: 1800000 },
  { mois: 'Nov', chantiers: 15, budget: 2100000 },
  { mois: 'Dec', chantiers: 18, budget: 2300000 },
  { mois: 'Jan', chantiers: 16, budget: 2450000 },
  { mois: 'Fév', chantiers: 14, budget: 2200000 },
  { mois: 'Mar', chantiers: 19, budget: 2650000 }
];

export const repartitionStatuts = [
  { statut: 'En cours', nombre: 8, couleur: '#4A90E2' },
  { statut: 'Terminé', nombre: 5, couleur: '#355E3B' },
  { statut: 'En attente', nombre: 2, couleur: '#D2B48C' },
  { statut: 'Validé', nombre: 3, couleur: '#7D7D7D' }
];
