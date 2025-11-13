export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  description: string;
  logoUrl: string;
}

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Développeur React Senior',
    company: 'Sankofa Solutions',
    location: 'Dakar, Sénégal',
    type: 'Temps plein',
    description: 'Nous recherchons un développeur React expérimenté pour construire la prochaine génération de nos applications web. Vous travaillerez sur des projets innovants avec une équipe talentueuse.',
    logoUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6d006121-a994-4eb0-a799-4dfcf64e16cf/sankofa-logo-itnyvvm-1762392285800.webp',
  },
  {
    id: '2',
    title: 'Chef de Produit',
    company: 'Zuri Market',
    location: 'Nairobi, Kenya',
    type: 'Temps plein',
    description: 'Zuri Market recherche un Chef de Produit pour piloter la stratégie et le développement de notre place de marché en ligne. Expérience en e-commerce requise.',
    logoUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6d006121-a994-4eb0-a799-4dfcf64e16cf/zuri-logo-sipv01t-1762392293650.webp',
  },
  {
    id: '3',
    title: 'Spécialiste Marketing Digital',
    company: 'Jollof Kitchen',
    location: 'Lagos, Nigeria',
    type: 'Contrat',
    description: 'Rejoignez notre équipe pour développer et exécuter des stratégies de marketing digital afin de promouvoir notre service de livraison de repas.',
    logoUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6d006121-a994-4eb0-a799-4dfcf64e16cf/jollof-logo-49f5g3g-1762392299631.webp',
  },
  {
    id: '4',
    title: 'Ingénieur DevOps',
    company: 'Ubuntu Tech',
    location: 'Le Cap, Afrique du Sud',
    type: 'Temps plein',
    description: 'Automatisez et améliorez nos processus de déploiement et d’infrastructure. Expérience avec AWS, Docker et Kubernetes souhaitée.',
    logoUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6d006121-a994-4eb0-a799-4dfcf64e16cf/ubuntu-logo-zvk8wep-1762392305834.webp',
  },
  {
    id: '5',
    title: 'Architecte Cybersécurité',
    company: 'Imani Systems',
    location: 'Kigali, Rwanda',
    type: 'Temps plein',
    description: 'Concevoir et mettre en œuvre des solutions de sécurité robustes pour protéger les données de nos clients. Expertise en sécurité cloud et réseau.',
    logoUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6d006121-a994-4eb0-a799-4dfcf64e16cf/imani-logo-ez5iy3l-1762392311960.webp',
  },
  {
    id: '6',
    title: 'Développeur Full-Stack (Python/JS)',
    company: 'Akiba Pay',
    location: 'Dar es Salaam, Tanzanie',
    type: 'Temps plein',
    description: 'Participez au développement de notre plateforme de paiement, du backend en Python (Django) au frontend en JavaScript (React).',
    logoUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6d006121-a994-4eb0-a799-4dfcf64e16cf/akiba-logo-swjel85-1762392319064.webp',
  },
  {
    id: '7',
    title: 'Responsable Logistique E-commerce',
    company: 'Asante Shop',
    location: 'Accra, Ghana',
    type: 'Temps plein',
    description: 'Gérer et optimiser l’ensemble de la chaîne logistique pour notre boutique en ligne, de la gestion des stocks à la livraison finale.',
    logoUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6d006121-a994-4eb0-a799-4dfcf64e16cf/asante-logo-43h4dyb-1762392326108.webp',
  },
  {
    id: '8',
    title: 'Assistant Service Clientèle - Bilingue',
    company: 'Karibu Store',
    location: 'Casablanca, Maroc',
    type: 'Temps partiel',
    description: 'Fournir un support client exceptionnel en français et en arabe pour notre clientèle. Excellentes compétences en communication requises.',
    logoUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6d006121-a994-4eb0-a799-4dfcf64e16cf/karibu-logo-7534e10-1762392337101.webp',
  },
];
