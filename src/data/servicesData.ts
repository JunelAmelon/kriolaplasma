export interface ServiceDetail {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  heroImage: string;
  gallery: string[];
  
  // Section "Qu'est-ce que c'est"
  whatIsIt: {
    description: string[];
    technicalDetails?: string;
  };
  
  // Section "Multi-actions"
  multiActions: {
    title: string;
    categories: {
      name: string;
      icon: string;
      benefits: string[];
      stats?: string;
    }[];
  };
  
  // Résultats
  results: {
    immediate: string;
    progressive: string;
    final: string;
    sessions: string;
    maintenance?: string;
  };
  
  // Déroulé du soin
  process: {
    before: string[];
    during: string[];
    sensations: string[];
  };
  
  // Effets post-soin
  postCare: {
    possibleEffects: {
      effect: string;
      duration: string;
    }[];
    protocol: string[];
    timeline: {
      day: string;
      description: string;
    }[];
  };
  
  // Études et innovations
  studies?: {
    year: string;
    source: string;
    result: string;
  }[];
  
  // Informations pratiques
  pricing: {
    base: string;
    options?: { name: string; price: string }[];
  };
  duration: string;
  rating: number;
  category: string;
}

export const servicesDetailedData: ServiceDetail[] = [
  {
    id: 1,
    slug: "plasma-froid-russe-combo",
    title: "Plasma Froid Russe Combo",
    subtitle: "Le soin profond dermo-esthétique avancé, sans chirurgie, sans éviction sociale",
    heroImage: "https://store.epotam.com/img/cms/Protocolos/Plasma-froid/protocole-plasma-froid_1.jpg",
    gallery: [
      "https://store.epotam.com/img/cms/Protocolos/Plasma-froid/protocole-plasma-froid_1.jpg",
      "https://alfa-laser.com/wp-content/uploads/2020/03/mesotherapie-sans-aiguille-1000x625.jpg",
      "https://www.bainsdecluny.fr/wp-content/uploads/2024/09/Design-sans-titre-1.png"
    ],
    
    whatIsIt: {
      description: [
        "Le Plasma Froid Russe est un soin régénérant profond grâce à une technologie avancée qui révolutionne l'approche des soins de la peau. Il s'agit d'un soin sans contact, non-invasif, sans douleur et sans produit, qui stimule la régénération cellulaire en profondeur.",
        "Le terme 'Russe' fait référence à la technologie et la méthode développées initialement en Russie dès 2015, basée sur l'Arc System. Cette méthode a été validée par plusieurs études cliniques internationales, démontrant une augmentation de la synthèse de collagène de +42 % et d'élastine de +28 %.",
        "Le plasma est le quatrième état de la matière, au même titre que le solide, le liquide et le gaz. Dans le soin Plasma Froid Russe, une technologie de pointe appelée Arc System permet de générer un gaz ionisé, qui va créer un champ énergétique stimulant directement les cellules cutanées."
      ],
      technicalDetails: "L'Arc System utilise une fréquence de 50 kHz et une tension d'environ 3 kV, permettant une ionisation ciblée jusqu'à 2 mm de profondeur, sans toucher la peau. Cela garantit une stimulation cellulaire contrôlée sans brûlure ni douleur."
    },
    
    multiActions: {
      title: "Un soin multi-actions, pour des résultats visibles et durables",
      categories: [
        {
          name: "Anti-âge & rajeunissement",
          icon: "Clock",
          benefits: [
            "Lutte contre les rides, ridules, relâchement cutané",
            "Redensifie et raffermit la peau",
            "Stimule l'élasticité et redéfinit les contours du visage",
            "Lifting cellulaire et/ou traitement des paupières tombantes de manière non chirurgicale"
          ],
          stats: "Réduction moyenne de 40% des rides après 2 séances espacées de 4 à 6 semaines"
        },
        {
          name: "Correction & régularisation cutanée",
          icon: "Shield",
          benefits: [
            "Estompe et fait disparaître les cicatrices (acné, chirurgies, etc.)",
            "Traite les taches pigmentaires et l'hyperpigmentation",
            "Améliore la texture de la peau",
            "Traite les vergetures"
          ],
          stats: "Visibilité réduite de 45 % dès la 2ᵉ séance"
        },
        {
          name: "Amincissement & remodelage corporel",
          icon: "Zap",
          benefits: [
            "Réduit les amas graisseux localisés",
            "Raffermit les zones relâchées",
            "Améliore la silhouette de façon progressive et naturelle",
            "Action ciblée sur les zones rebelles"
          ]
        },
        {
          name: "Stimulation capillaire",
          icon: "Star",
          benefits: [
            "Traite l'alopécie, la chute de cheveux, la calvitie",
            "Favorise la repousse et densifie la chevelure",
            "Crée de nouveaux bulbes capillaires via la régénération cellulaire",
            "Renforce la fibre capillaire"
          ],
          stats: "Augmentation de 20 % de densité capillaire après 3 séances"
        }
      ]
    },
    
    results: {
      immediate: "Résultat sous-cutané dès la première séance (même s'il peut être invisible)",
      progressive: "Résultat visible évolutif au fil des semaines",
      final: "Résultat définitif entre 2 à 3 mois après la dernière séance",
      sessions: "En moyenne 3 séances (1 + 2 retouches), espacées de 4 à 6 semaines",
      maintenance: "Ce soin étant non invasif il n'y a aucune contre indication à faire autant de séances que vous le souhaitez. Il n'est donc pas rare que nos clients effectuent une séance de retouche toutes les six semaines en « entretien »."
    },
    
    process: {
      before: [
        "Un consentement éclairé est signé avec votre praticienne",
        "Possibilité d'appliquer une crème anesthésiante si vous craignez une hypersensibilité"
      ],
      during: [
        "Soin sans contact, non-invasif",
        "Durée selon le protocole personnalisé",
        "Technologie Arc System en action",
        "Stimulation ciblée des zones à traiter"
      ],
      sensations: [
        "Légère sensation de chauffe",
        "Picotement énergétique",
        "Chatouillement lié à l'émission du plasma froid",
        "Totalement supportable, sans douleur intense ni chaleur prolongée"
      ]
    },
    
    postCare: {
      possibleEffects: [
        { effect: "Rougeurs légères (hyperthermie)", duration: "0-4 heures" },
        { effect: "Croûtes superficielles très fines", duration: "Apparaissent J+1, tombent entre J+3 et J+7" },
        { effect: "Œdèmes sur les paupières", duration: "Résorbés en 24-48h" },
        { effect: "Zone légèrement blanchie ou assombrie", duration: "Quelques jours" }
      ],
      protocol: [
        "Respect strict des consignes post-traitement données par votre praticienne",
        "Éviter sauna/jacuzzi pendant 48h",
        "Alimentation hydratante recommandée",
        "SPF 50 toute la semaine obligatoire",
        "Pas d'exposition directe au soleil les jours suivants",
        "Possibilité de se maquiller dès 48h après le soin",
        "Hydratation intensive et protection solaire"
      ],
      timeline: [
        { day: "J+0", description: "Rougeurs possibles, disparaissent en quelques heures" },
        { day: "J+1", description: "Apparition possible de croûtes superficielles" },
        { day: "J+3 à J+7", description: "Chute naturelle des croûtes" },
        { day: "J+7", description: "Appel de suivi avec votre thérapeute" }
      ]
    },
    
    studies: [
      {
        year: "2024",
        source: "Journal of Aesthetic Dermatology (Russie)",
        result: "Production de collagène boostée de +38 % 3 mois après 4 séances de Plasma Froid Russe"
      },
      {
        year: "2015-2024",
        source: "Études cliniques internationales",
        result: "Augmentation de la synthèse de collagène de +42 % et d'élastine de +28 %"
      }
    ],
    
    pricing: {
      base: "400€ visage / 600€ corps",
      options: [
        { name: "Séance unique visage", price: "400€" },
        { name: "Séance unique corps", price: "600€" },
        { name: "Pack 3 séances visage", price: "1080€" },
        { name: "Pack 3 séances corps", price: "1620€" }
      ]
    },
    duration: "Selon protocole (60-90 min)",
    rating: 5.0,
    category: "Technologie"
  },
  
  {
    id: 2,
    slug: "hydraflash",
    title: "HydraFlash",
    subtitle: "Le nettoyage express qui révèle l'éclat de votre peau",
    heroImage: "https://www.bainsdecluny.fr/wp-content/uploads/2024/09/Design-sans-titre-1.png",
    gallery: [
      "https://www.bainsdecluny.fr/wp-content/uploads/2024/09/Design-sans-titre-1.png",
      "https://alfa-laser.com/wp-content/uploads/2020/03/mesotherapie-sans-aiguille-1000x625.jpg"
    ],
    
    whatIsIt: {
      description: [
        "L'HydraFlash est un soin visage express conçu pour les adultes qui souhaitent retrouver une peau nette, douce et hydratée en seulement 30 minutes.",
        "Ce protocole combine un double nettoyage en profondeur, un gommage doux, une hydratation intense et un modelage relaxant pour un résultat immédiat et visible.",
        "Idéal pour un coup d'éclat avant un événement ou simplement pour prendre soin de vous dans un temps limité."
      ]
    },
    
    multiActions: {
      title: "Les bénéfices de l'HydraFlash",
      categories: [
        {
          name: "Nettoyage en profondeur",
          icon: "Shield",
          benefits: [
            "Double nettoyage pour éliminer impuretés et maquillage",
            "Désobstruction des pores",
            "Peau purifiée et respirante",
            "Élimination des cellules mortes"
          ]
        },
        {
          name: "Hydratation immédiate",
          icon: "Sun",
          benefits: [
            "Apport d'hydratation intense",
            "Peau repulpée et confortable",
            "Éclat retrouvé instantanément",
            "Barrière cutanée renforcée"
          ]
        },
        {
          name: "Moment détente",
          icon: "Star",
          benefits: [
            "Modelage relaxant du visage",
            "Pause bien-être express",
            "Sensation de fraîcheur durable",
            "Détente des traits"
          ]
        },
        {
          name: "Éclat instantané",
          icon: "Clock",
          benefits: [
            "Teint lumineux immédiat",
            "Peau lissée et douce",
            "Effet bonne mine garanti",
            "Résultat visible dès la sortie"
          ]
        }
      ]
    },
    
    results: {
      immediate: "Peau nette, douce et fraîche dès la sortie",
      progressive: "Hydratation maintenue pendant 48-72h",
      final: "Teint éclatant et unifié",
      sessions: "Cure recommandée : 1 séance par semaine pendant 4 semaines, puis 1 fois par mois en entretien"
    },
    
    process: {
      before: [
        "Consultation rapide pour identifier votre type de peau",
        "Installation confortable sur la table de soin"
      ],
      during: [
        "Double nettoyage doux et profond",
        "Gommage enzymatique adapté",
        "Application de sérum hydratant",
        "Modelage relaxant du visage",
        "Masque hydratant express"
      ],
      sensations: [
        "Sensation de fraîcheur agréable",
        "Douceur et confort",
        "Relaxation profonde",
        "Peau qui respire"
      ]
    },
    
    postCare: {
      possibleEffects: [
        { effect: "Légère rougeur (très rare)", duration: "30 minutes maximum" }
      ],
      protocol: [
        "Éviter le maquillage pendant 2-3 heures si possible",
        "Hydrater régulièrement à domicile",
        "Protection solaire quotidienne SPF 30 minimum",
        "Boire beaucoup d'eau"
      ],
      timeline: [
        { day: "J+0", description: "Peau nette et hydratée immédiatement" },
        { day: "J+1", description: "Maintien de l'éclat et de la fraîcheur" },
        { day: "J+2 à J+3", description: "Hydratation optimale" },
        { day: "J+4 à J+7", description: "Peau douce et confortable" }
      ]
    },
    
    pricing: {
      base: "50€",
      options: [
        { name: "Séance unique", price: "50€" },
        { name: "Cure 4 séances", price: "180€" },
        { name: "Cure 8 séances", price: "320€" }
      ]
    },
    duration: "30 min",
    rating: 4.7,
    category: "Adulte"
  },

  {
    id: 3,
    slug: "hydrakids",
    title: "Hydrakids",
    subtitle: "Le soin visage doux spécialement conçu pour les enfants",
    heroImage: "https://www.novakid.fr/blog/wp-content/uploads/2023/05/342970862_2062060560651766_3594670216634424754_n.jpg",
    gallery: [
      "https://www.novakid.fr/blog/wp-content/uploads/2023/05/342970862_2062060560651766_3594670216634424754_n.jpg"
    ],
    
    whatIsIt: {
      description: [
        "Hydrakids est un soin visage spécialement développé pour les enfants dès 6 ans, avec des produits ultra-doux et adaptés à leur peau délicate.",
        "Ce soin initie les plus jeunes aux bonnes pratiques d'hygiène cutanée tout en leur offrant un moment de détente et de bien-être.",
        "Parfait pour traiter les petites imperfections, hydrater la peau et créer une routine beauté saine dès le plus jeune âge."
      ]
    },
    
    multiActions: {
      title: "Les bénéfices d'Hydrakids",
      categories: [
        {
          name: "Soin adapté aux enfants",
          icon: "Shield",
          benefits: [
            "Produits ultra-doux et hypoallergéniques",
            "Formules testées pédiatriquement",
            "Nettoyage en douceur sans agresser",
            "Respect de la peau délicate"
          ]
        },
        {
          name: "Éducation beauté",
          icon: "Star",
          benefits: [
            "Apprentissage des bons gestes",
            "Initiation à l'hygiène cutanée",
            "Moment privilégié parent-enfant",
            "Confiance en soi renforcée"
          ]
        },
        {
          name: "Protection et hydratation",
          icon: "Sun",
          benefits: [
            "Peau protégée et hydratée",
            "Apaisement des irritations",
            "Prévention des imperfections",
            "Peau douce et confortable"
          ]
        },
        {
          name: "Moment ludique",
          icon: "Clock",
          benefits: [
            "Expérience adaptée aux enfants",
            "Approche douce et rassurante",
            "Création d'une routine positive",
            "Autonomie et confiance"
          ]
        }
      ]
    },
    
    results: {
      immediate: "Peau propre, douce et apaisée",
      progressive: "Amélioration de la texture cutanée",
      final: "Peau saine et protégée",
      sessions: "1 séance par mois recommandée pour maintenir une peau saine"
    },
    
    process: {
      before: [
        "Accueil chaleureux de l'enfant et du parent",
        "Explication ludique du déroulement du soin"
      ],
      during: [
        "Nettoyage doux avec produits adaptés",
        "Gommage très doux si nécessaire",
        "Hydratation légère",
        "Modelage relaxant et apaisant",
        "Application de crème protectrice"
      ],
      sensations: [
        "Douceur et confort",
        "Fraîcheur agréable",
        "Moment ludique et relaxant",
        "Aucune sensation désagréable"
      ]
    },
    
    postCare: {
      possibleEffects: [],
      protocol: [
        "Continuer l'hydratation à la maison",
        "Protection solaire adaptée aux enfants",
        "Nettoyage quotidien doux le soir",
        "Encourager de bonnes habitudes"
      ],
      timeline: [
        { day: "J+0", description: "Peau propre et hydratée" },
        { day: "J+1 à J+7", description: "Peau douce et protégée" },
        { day: "J+8 à J+15", description: "Maintien de l'hydratation" },
        { day: "J+16 à J+30", description: "Routine bien établie" }
      ]
    },
    
    pricing: {
      base: "30€"
    },
    duration: "30 min",
    rating: 4.8,
    category: "Enfants"
  },

  {
    id: 4,
    slug: "hydrapure-skin",
    title: "Hydrapure Skin",
    subtitle: "L'hydratation profonde inspirée de l'hydrafacial",
    heroImage: "https://alfa-laser.com/wp-content/uploads/2020/03/mesotherapie-sans-aiguille-1000x625.jpg",
    gallery: [
      "https://alfa-laser.com/wp-content/uploads/2020/03/mesotherapie-sans-aiguille-1000x625.jpg",
      "https://www.bainsdecluny.fr/wp-content/uploads/2024/09/Design-sans-titre-1.png"
    ],
    
    whatIsIt: {
      description: [
        "Hydrapure Skin est un soin inspiré de la célèbre technique hydrafacial, conçu pour nettoyer, exfolier, hydrater et restaurer la barrière cutanée en profondeur.",
        "Ce protocole combine plusieurs technologies pour offrir un résultat visible dès la première séance : peau éclatante, hydratée et texture affinée.",
        "Idéal pour tous les types de peaux, même les plus sensibles, ce soin non-invasif apporte une hydratation intense et durable."
      ]
    },
    
    multiActions: {
      title: "Les actions d'Hydrapure Skin",
      categories: [
        {
          name: "Nettoyage & exfoliation",
          icon: "Shield",
          benefits: [
            "Nettoyage en profondeur des pores",
            "Exfoliation douce sans agression",
            "Élimination des impuretés et cellules mortes",
            "Peau purifiée et lisse"
          ]
        },
        {
          name: "Hydratation intense",
          icon: "Sun",
          benefits: [
            "Infusion de sérums hydratants",
            "Peau intensément hydratée",
            "Barrière cutanée restaurée",
            "Éclat retrouvé immédiatement"
          ],
          stats: "Hydratation augmentée de 60% après une séance"
        },
        {
          name: "Amélioration de la texture",
          icon: "Star",
          benefits: [
            "Grain de peau affiné",
            "Pores resserrés",
            "Teint unifié",
            "Peau lisse et douce"
          ]
        }
      ]
    },
    
    results: {
      immediate: "Peau éclatante, hydratée et douce dès la sortie",
      progressive: "Amélioration continue de la texture sur 2 semaines",
      final: "Peau transformée, hydratée en profondeur",
      sessions: "Cure recommandée : 3 à 6 séances espacées de 2 à 3 semaines"
    },
    
    process: {
      before: [
        "Diagnostic de peau personnalisé",
        "Choix des sérums adaptés à votre peau"
      ],
      during: [
        "Nettoyage et démaquillage profond",
        "Exfoliation enzymatique douce",
        "Extraction des impuretés",
        "Infusion de sérums hydratants",
        "Masque apaisant et hydratant"
      ],
      sensations: [
        "Sensation de fraîcheur",
        "Légère aspiration lors de l'extraction",
        "Confort et douceur",
        "Relaxation totale"
      ]
    },
    
    postCare: {
      possibleEffects: [
        { effect: "Légères rougeurs", duration: "1-2 heures" }
      ],
      protocol: [
        "Éviter le maquillage pendant 4 heures",
        "Hydratation quotidienne à domicile",
        "Protection solaire SPF 50",
        "Éviter les gommages pendant 48h",
        "Boire beaucoup d'eau"
      ],
      timeline: [
        { day: "J+0", description: "Peau éclatante et hydratée" },
        { day: "J+1 à J+3", description: "Hydratation intense maintenue" },
        { day: "J+4 à J+7", description: "Amélioration de la texture" },
        { day: "J+8 à J+14", description: "Résultats optimaux visibles" }
      ]
    },
    
    pricing: {
      base: "100€",
      options: [
        { name: "Séance unique", price: "100€" },
        { name: "Cure 3 séances", price: "270€" },
        { name: "Cure 6 séances", price: "480€" }
      ]
    },
    duration: "50 min",
    rating: 4.9,
    category: "Hydratation"
  },

  {
    id: 5,
    slug: "hydrayoung-skin",
    title: "HydraYoung Skin",
    subtitle: "Le soin hydratant anti-âge pour une peau rajeunie",
    heroImage: "https://thumbs.dreamstime.com/b/face-skincare-beauty-black-woman-using-serum-antiaging-her-skin-studio-orange-background-face-skincare-259251102.jpg",
    gallery: [
      "https://thumbs.dreamstime.com/b/face-skincare-beauty-black-woman-using-serum-antiaging-her-skin-studio-orange-background-face-skincare-259251102.jpg",
      "https://alfa-laser.com/wp-content/uploads/2020/03/mesotherapie-sans-aiguille-1000x625.jpg"
    ],
    
    whatIsIt: {
      description: [
        "HydraYoung Skin est un soin anti-âge complet qui combine hydratation intense, stimulation cellulaire et régénération cutanée pour lutter contre les signes du vieillissement.",
        "Ce protocole avancé utilise des technologies de pointe pour stimuler la production de collagène, lisser les rides et redonner fermeté et éclat à la peau.",
        "Parfait pour les peaux matures ou les premiers signes de l'âge, ce soin offre un véritable effet jeunesse visible et durable."
      ]
    },
    
    multiActions: {
      title: "Les actions anti-âge d'HydraYoung Skin",
      categories: [
        {
          name: "Stimulation du collagène",
          icon: "Zap",
          benefits: [
            "Activation des fibroblastes",
            "Production de collagène stimulée",
            "Peau redensifiée",
            "Fermeté retrouvée"
          ],
          stats: "Augmentation de 35% de la production de collagène"
        },
        {
          name: "Lissage des rides",
          icon: "Clock",
          benefits: [
            "Rides et ridules atténuées",
            "Traits lissés",
            "Peau repulpée",
            "Effet lifting naturel"
          ],
          stats: "Réduction de 30% des rides après 3 séances"
        },
        {
          name: "Éclat jeunesse",
          icon: "Star",
          benefits: [
            "Teint lumineux et unifié",
            "Taches pigmentaires atténuées",
            "Peau éclatante",
            "Aspect rajeuni"
          ]
        },
        {
          name: "Hydratation profonde",
          icon: "Shield",
          benefits: [
            "Hydratation longue durée",
            "Confort immédiat",
            "Barrière cutanée renforcée",
            "Peau souple et douce"
          ]
        }
      ]
    },
    
    results: {
      immediate: "Peau hydratée, repulpée et éclatante",
      progressive: "Amélioration de la fermeté et réduction des rides",
      final: "Peau visiblement rajeunie et régénérée",
      sessions: "Cure recommandée : 4 à 6 séances espacées de 3 semaines"
    },
    
    process: {
      before: [
        "Diagnostic anti-âge personnalisé",
        "Définition des zones à traiter en priorité"
      ],
      during: [
        "Nettoyage et préparation de la peau",
        "Application de sérums anti-âge concentrés",
        "Stimulation cellulaire par technologies avancées",
        "Massage anti-âge drainant",
        "Masque régénérant et raffermissant"
      ],
      sensations: [
        "Sensation de chaleur douce",
        "Picotements légers (stimulation)",
        "Confort et relaxation",
        "Peau qui se raffermit"
      ]
    },
    
    postCare: {
      possibleEffects: [
        { effect: "Légères rougeurs", duration: "2-4 heures" },
        { effect: "Sensation de chaleur", duration: "1 heure" }
      ],
      protocol: [
        "Hydratation intensive à domicile",
        "Protection solaire SPF 50 obligatoire",
        "Éviter les expositions solaires",
        "Utiliser des soins anti-âge adaptés",
        "Boire beaucoup d'eau"
      ],
      timeline: [
        { day: "J+0", description: "Peau repulpée et éclatante" },
        { day: "J+3 à J+7", description: "Amélioration de la fermeté" },
        { day: "J+8 à J+14", description: "Réduction visible des rides" },
        { day: "J+15 à J+21", description: "Résultats anti-âge optimaux" }
      ]
    },
    
    pricing: {
      base: "À partir de 130€",
      options: [
        { name: "Séance unique", price: "130€" },
        { name: "Cure 4 séances", price: "468€" },
        { name: "Cure 6 séances", price: "660€" }
      ]
    },
    duration: "80 min",
    rating: 5.0,
    category: "Anti-âge"
  },

  {
    id: 6,
    slug: "sos-acne",
    title: "SOS Acné",
    subtitle: "Le traitement ciblé pour une peau assainie et purifiée",
    heroImage: "https://www.lm-natura.com/wp-content/uploads/2023/09/Acne-severe-cover-660x402.jpg",
    gallery: [
      "https://www.lm-natura.com/wp-content/uploads/2023/09/Acne-severe-cover-660x402.jpg",
      "https://alfa-laser.com/wp-content/uploads/2020/03/mesotherapie-sans-aiguille-1000x625.jpg"
    ],
    
    whatIsIt: {
      description: [
        "SOS Acné est un traitement ciblé des problématiques acnéiques, adapté au visage ou au corps, selon le degré d'inflammation et les besoins spécifiques de votre peau.",
        "Ce protocole combine nettoyage en profondeur, traitement antibactérien, régulation du sébum et apaisement pour réduire les inflammations et prévenir les récidives.",
        "Que vous souffriez d'acné légère, modérée ou sévère, ce soin personnalisé vous aide à retrouver une peau saine, nette et apaisée."
      ]
    },
    
    multiActions: {
      title: "Les actions du traitement SOS Acné",
      categories: [
        {
          name: "Action antibactérienne",
          icon: "Shield",
          benefits: [
            "Élimination des bactéries responsables de l'acné",
            "Réduction des inflammations",
            "Prévention des nouvelles éruptions",
            "Peau assainie"
          ]
        },
        {
          name: "Régulation du sébum",
          icon: "Sun",
          benefits: [
            "Contrôle de la production de sébum",
            "Pores désobstrués",
            "Peau moins grasse",
            "Matité retrouvée"
          ],
          stats: "Réduction de 50% de la production de sébum"
        },
        {
          name: "Cicatrisation & apaisement",
          icon: "Star",
          benefits: [
            "Cicatrisation accélérée",
            "Marques atténuées",
            "Peau apaisée",
            "Texture améliorée"
          ]
        },
        {
          name: "Prévention durable",
          icon: "Clock",
          benefits: [
            "Réduction des récidives",
            "Peau équilibrée",
            "Protection long terme",
            "Résultats durables"
          ]
        }
      ]
    },
    
    results: {
      immediate: "Inflammations réduites, peau apaisée",
      progressive: "Diminution des éruptions et amélioration de la texture",
      final: "Peau nette, saine et équilibrée",
      sessions: "Cure recommandée : 6 à 10 séances espacées de 1 à 2 semaines selon la sévérité"
    },
    
    process: {
      before: [
        "Diagnostic acné personnalisé",
        "Évaluation du degré d'inflammation",
        "Définition du protocole adapté"
      ],
      during: [
        "Nettoyage profond et désincrustant",
        "Extraction douce des comédons si nécessaire",
        "Application de sérums antibactériens",
        "Traitement ciblé des zones inflammées",
        "Masque purifiant et apaisant"
      ],
      sensations: [
        "Sensation de fraîcheur",
        "Légère chaleur sur les zones traitées",
        "Apaisement progressif",
        "Peau qui respire"
      ]
    },
    
    postCare: {
      possibleEffects: [
        { effect: "Rougeurs sur les zones traitées", duration: "2-6 heures" },
        { effect: "Légère desquamation", duration: "2-3 jours" },
        { effect: "Purge possible (nouvelles éruptions temporaires)", duration: "1-2 semaines" }
      ],
      protocol: [
        "Nettoyage doux matin et soir",
        "Utiliser des produits non comédogènes",
        "Protection solaire SPF 50 obligatoire",
        "Ne pas toucher ou percer les boutons",
        "Hydratation légère adaptée aux peaux acnéiques",
        "Éviter le maquillage pendant 24h"
      ],
      timeline: [
        { day: "J+0", description: "Peau purifiée et apaisée" },
        { day: "J+1 à J+3", description: "Phase de purge possible" },
        { day: "J+4 à J+7", description: "Réduction des inflammations" },
        { day: "J+8 à J+14", description: "Amélioration nette visible" }
      ]
    },
    
    pricing: {
      base: "À partir de 150€",
      options: [
        { name: "Séance unique visage", price: "150€" },
        { name: "Séance unique dos", price: "200€" },
        { name: "Cure 6 séances visage", price: "810€" },
        { name: "Cure 6 séances dos", price: "1080€" }
      ]
    },
    duration: "Selon zone (60-90 min)",
    rating: 4.9,
    category: "Problématique"
  },

  {
    id: 7,
    slug: "suis-moi-du-regard",
    title: "Suis-moi du Regard",
    subtitle: "Le traitement du contour des yeux pour un regard lumineux",
    heroImage: "https://chirurgieesthetiquelavocat.com/images/questions-frequentes/lifting-paupieres-bordeaux.jpg",
    gallery: [
      "https://chirurgieesthetiquelavocat.com/images/questions-frequentes/lifting-paupieres-bordeaux.jpg",
      "https://thumbs.dreamstime.com/b/face-skincare-beauty-black-woman-using-serum-antiaging-her-skin-studio-orange-background-face-skincare-259251102.jpg"
    ],
    
    whatIsIt: {
      description: [
        "Suis-moi du Regard est un traitement spécialisé du contour des yeux, des paupières et des cernes pour un regard reposé, lumineux et rajeuni.",
        "Cette zone délicate nécessite une expertise particulière. Notre protocole combine technologies avancées et gestes précis pour traiter les poches, les cernes, les rides et le relâchement des paupières.",
        "Résultat : un regard défatigué, des zones lissées et revitalisées, sans chirurgie ni éviction sociale."
      ]
    },
    
    multiActions: {
      title: "Les actions du traitement du regard",
      categories: [
        {
          name: "Traitement des paupières",
          icon: "Eye",
          benefits: [
            "Raffermissement des paupières tombantes",
            "Lifting non chirurgical",
            "Regard ouvert et rajeuni",
            "Réduction du relâchement"
          ]
        },
        {
          name: "Réduction des cernes",
          icon: "Sun",
          benefits: [
            "Cernes atténués",
            "Circulation améliorée",
            "Regard moins fatigué",
            "Teint unifié"
          ],
          stats: "Réduction de 40% des cernes après 2 séances"
        },
        {
          name: "Lissage des rides",
          icon: "Clock",
          benefits: [
            "Rides du contour de l'œil atténuées",
            "Pattes d'oie lissées",
            "Peau repulpée",
            "Regard rajeuni"
          ]
        },
        {
          name: "Éclat du regard",
          icon: "Star",
          benefits: [
            "Regard lumineux et reposé",
            "Zone défatigée",
            "Jeunesse retrouvée",
            "Résultat naturel"
          ]
        }
      ]
    },
    
    results: {
      immediate: "Regard défatigué et lumineux",
      progressive: "Amélioration du raffermissement et réduction des rides",
      final: "Contour des yeux transformé, regard rajeuni",
      sessions: "2 à 4 séances espacées de 4 à 6 semaines"
    },
    
    process: {
      before: [
        "Diagnostic du contour de l'œil",
        "Définition des zones à traiter",
        "Retrait des lentilles de contact si nécessaire"
      ],
      during: [
        "Nettoyage délicat de la zone",
        "Application de gel protecteur",
        "Traitement ciblé des paupières et cernes",
        "Stimulation du contour de l'œil",
        "Application de soin apaisant"
      ],
      sensations: [
        "Légère chaleur",
        "Picotements très légers",
        "Sensation de raffermissement",
        "Confort global"
      ]
    },
    
    postCare: {
      possibleEffects: [
        { effect: "Œdèmes légers", duration: "24-48 heures" },
        { effect: "Rougeurs", duration: "2-4 heures" },
        { effect: "Petites croûtes superficielles (paupières)", duration: "3-7 jours" }
      ],
      protocol: [
        "Éviter de frotter les yeux",
        "Appliquer des compresses fraîches si œdème",
        "Protection solaire SPF 50",
        "Éviter le maquillage des yeux pendant 48h",
        "Hydratation du contour de l'œil",
        "Éviter les lentilles de contact pendant 24h"
      ],
      timeline: [
        { day: "J+0", description: "Possible léger œdème" },
        { day: "J+1 à J+2", description: "Résorption de l'œdème" },
        { day: "J+3 à J+7", description: "Chute des croûtes si présentes" },
        { day: "J+14 à J+30", description: "Résultats visibles progressifs" }
      ]
    },
    
    pricing: {
      base: "300€",
      options: [
        { name: "Séance unique", price: "300€" },
        { name: "Pack 2 séances", price: "540€" },
        { name: "Pack 4 séances", price: "960€" }
      ]
    },
    duration: "40 min",
    rating: 5.0,
    category: "Regard"
  },

  {
    id: 8,
    slug: "beau-sourire",
    title: "Beau Sourire",
    subtitle: "Le traitement des rides du sourire pour des traits détendus",
    heroImage: "https://png.pngtree.com/thumb_back/fh260/background/20230612/pngtree-woman-who-laughs-is-smiling-image_2930565.jpg",
    gallery: [
      "https://png.pngtree.com/thumb_back/fh260/background/20230612/pngtree-woman-who-laughs-is-smiling-image_2930565.jpg",
      "https://thumbs.dreamstime.com/b/face-skincare-beauty-black-woman-using-serum-antiaging-her-skin-studio-orange-background-face-skincare-259251102.jpg"
    ],
    
    whatIsIt: {
      description: [
        "Beau Sourire est un traitement ciblé des rides du sourire et des zones péri-buccales pour adoucir les traits et retrouver un sourire naturel et détendu.",
        "Ce soin traite spécifiquement les sillons naso-géniens, les rides du contour de la bouche et les plis d'amertume pour un résultat harmonieux et naturel.",
        "Sans injection, sans chirurgie, ce traitement redonne du volume, lisse les rides et redéfinit le contour de la bouche."
      ]
    },
    
    multiActions: {
      title: "Les actions du traitement Beau Sourire",
      categories: [
        {
          name: "Lissage des sillons",
          icon: "Scissors",
          benefits: [
            "Sillons naso-géniens atténués",
            "Rides du sourire lissées",
            "Traits détendus",
            "Aspect rajeuni"
          ]
        },
        {
          name: "Redéfinition du contour",
          icon: "Star",
          benefits: [
            "Contour de la bouche redessiné",
            "Volume restauré",
            "Plis d'amertume atténués",
            "Harmonie du visage"
          ],
          stats: "Réduction de 35% des rides péri-buccales"
        },
        {
          name: "Effet repulpant",
          icon: "Sun",
          benefits: [
            "Lèvres repulpées naturellement",
            "Peau redensifiée",
            "Hydratation profonde",
            "Éclat retrouvé"
          ]
        },
        {
          name: "Rajeunissement naturel",
          icon: "Clock",
          benefits: [
            "Résultat harmonieux",
            "Sourire rajeuni",
            "Effet naturel garanti",
            "Confiance retrouvée"
          ]
        }
      ]
    },
    
    results: {
      immediate: "Traits détendus, sourire adouci",
      progressive: "Amélioration du volume et lissage des rides",
      final: "Sourire rajeuni et naturel",
      sessions: "2 à 3 séances espacées de 4 à 6 semaines"
    },
    
    process: {
      before: [
        "Diagnostic de la zone péri-buccale",
        "Définition des zones à traiter",
        "Photos avant traitement"
      ],
      during: [
        "Nettoyage de la zone",
        "Application de gel anesthésiant si nécessaire",
        "Traitement ciblé des sillons et rides",
        "Stimulation du contour de la bouche",
        "Application de soin apaisant"
      ],
      sensations: [
        "Légère chaleur",
        "Picotements supportables",
        "Sensation de raffermissement",
        "Confort général"
      ]
    },
    
    postCare: {
      possibleEffects: [
        { effect: "Rougeurs", duration: "2-4 heures" },
        { effect: "Léger œdème", duration: "12-24 heures" },
        { effect: "Petites croûtes superficielles", duration: "3-5 jours" }
      ],
      protocol: [
        "Éviter de toucher la zone traitée",
        "Hydratation régulière",
        "Protection solaire SPF 50",
        "Éviter le maquillage pendant 24h",
        "Alimentation douce les premières heures",
        "Éviter les aliments trop chauds ou épicés"
      ],
      timeline: [
        { day: "J+0", description: "Possible léger œdème et rougeurs" },
        { day: "J+1 à J+3", description: "Résorption de l'œdème" },
        { day: "J+3 à J+5", description: "Chute des croûtes si présentes" },
        { day: "J+14 à J+30", description: "Résultats optimaux visibles" }
      ]
    },
    
    pricing: {
      base: "200€ / zone",
      options: [
        { name: "Sillons naso-géniens", price: "200€" },
        { name: "Contour de la bouche", price: "200€" },
        { name: "Pack complet (2 zones)", price: "360€" },
        { name: "Cure 3 séances pack complet", price: "972€" }
      ]
    },
    duration: "40 min",
    rating: 4.8,
    category: "Ciblé"
  }
];
