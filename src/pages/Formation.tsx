import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Clock, Star, Users, Calendar, CheckCircle, ArrowRight, FileText, Mail, CalendarDays, Award, Zap, Package, Sparkles, Monitor, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Types pour les formations
interface Perfectionnement {
  title: string;
  price: number;
  priceString: string;
  duration: string;
  startDates: string[];
}

interface Formation {
  id: number;
  title: string;
  description: string;
  price: number;
  priceString: string;
  duration: string;
  sessions: number;
  level: string;
  image: string;
  features: string[];
  startDates: string[];
  hasOnlineOption?: boolean;
  perfectionnement?: Perfectionnement;
}

interface Pack {
  id: number;
  title: string;
  description: string;
  originalPrice: number;
  price: number;
  priceString: string;
  savings: number;
  duration: string;
  level: string;
  image: string;
  badge: string;
  badgeColor: string;
  formations: string[];
  features: string[];
  startDates: string[];
  hasOnlineOption?: boolean;
}

// Liste des formations disponibles avec de meilleures images
const formations: Formation[] = [
  {
    id: 1,
    title: "Formation Plasma Froid Gun ",
    description: "Découvrez et maîtrisez l'utilisation du Plasma FroidGun dans ses différentes variantes pour des applications esthétiques innovantes.",
    price: 5000,
    priceString: "5 000€ (payable en plusieurs fois) | 2 500€ sans matériel",
    duration: "2 jours (10h-18h)",
    sessions: 2,
    level: "Tous niveaux",
    image: "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1",
    hasOnlineOption: false,
    features: [
      "Matériel complet / Livret de formation",
      "Pas de kit de démarrage inclus",
      "Suivi post-formation"
    ],
    startDates: ["21 janvier 2026"],
    perfectionnement: {
      title: "Perfectionnement Plasma Froid Gun",
      price: 1200,
      priceString: "1 200€",
      duration: "1 journée (7h)",
      startDates: ["18 février 2026"]
    }
  },
  {
    id: 2,
    title: "Formation Hydrapure Skeen",
    description: "Formation complète sur la technique Hydrapure Skeen, idéale pour purifier et revitaliser la peau avec des soins modernes.",
    price: 1200,
    priceString: "900€ sans matériel | 1 200€ avec matériel",
    duration: "1 jour",
    sessions: 1,
    level: "Tous niveaux",
    image: "https://dermafitcenter.com/wp-content/uploads/2025/07/formation-hydrapure-Derma-Fit-Center.jpg",
    hasOnlineOption: false,
    features: [
      "3 participants maximum",
      "Pas de kit inclus",
      "Liste de produits indispensables aux soins fournie"
    ],
    startDates: ["12 décembre 2025"],
    perfectionnement: {
      title: "Perfectionnement Hydrapure Skeen",
      price: 450,
      priceString: "450€",
      duration: "1 journée",
      startDates: ["9 janvier 2026"]
    }
  },
  {
    id: 3,
    title: "Peeling aux Algues",
    description: "Apprenez les protocoles avancés du peeling aux algues pour des soins esthétiques naturels et performants.",
    price: 800,
    priceString: "600€ sans kit | 800€ avec kit",
    duration: "1 journée",
    sessions: 1,
    level: "Confirmé",
    image: "https://static.wixstatic.com/media/11062b_ee4c6f7007fb49b5ab00657a5be9471a~mv2.jpg/v1/fill/w_640,h_458,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/11062b_ee4c6f7007fb49b5ab00657a5be9471a~mv2.jpg",
    hasOnlineOption: false,
    features: [
      "Pratique professionnelle",
      "Protocole sécurisé",
      "Option kit disponible"
    ],
    startDates: ["29 novembre 2025"],
    perfectionnement: {
      title: "Perfectionnement Peeling aux Algues",
      price: 350,
      priceString: "350€",
      duration: "1 journée",
      startDates: ["20 décembre 2025"]
    }
  },
  {
    id: 4,
    title: "Peeling Chimique",
    description: "Découvrez et maîtrisez les techniques du peeling chimique, adaptées aussi bien aux débutants qu'aux praticiens confirmés.",
    price: 800,
    priceString: "600€ sans kit | 800€ avec kit",
    duration: "1 journée",
    sessions: 1,
    level: "Débutant & Confirmé",
    image: "https://cdn.futura-sciences.com/cdn-cgi/image/width=1024,quality=50,format=auto/sources/images/qr/peeling-canonique.jpg",
    hasOnlineOption: false,
    features: [
      "Techniques adaptées à différents niveaux",
      "Protocole étape par étape",
      "Option kit disponible"
    ],
    startDates: ["6 décembre 2025"],
    perfectionnement: {
      title: "Perfectionnement Peeling Chimique",
      price: 350,
      priceString: "350€",
      duration: "1 journée",
      startDates: ["27 décembre 2025"]
    }
  },
  {
    id: 5,
    title: "Head Spa Japonais",
    description: "Initiez-vous à l'art du Head Spa Japonais, une technique ancestrale de relaxation et de soin du cuir chevelu.",
    price: 1000,
    priceString: "1 000€ en présentiel | 600€ en ligne",
    duration: "1 journée",
    sessions: 1,
    level: "Tous niveaux",
    image: "https://www.professionbienetre.fr/wp-content/uploads/2023/11/head-spa-tokyo-accroche-.png",
    hasOnlineOption: true,
    features: [
      "Disponible en présentiel ou en ligne",
      "Soin complet du cuir chevelu",
      "Relaxation et bien-être garantis"
    ],
    startDates: ["À venir"]
  },
  {
    id: 6,
    title: "Head Spa Coréen",
    description: "Découvrez les techniques modernes du Head Spa Coréen, alliant tradition et innovation pour des soins capillaires exceptionnels.",
    price: 1200,
    priceString: "1 200€ en présentiel | 800€ en ligne",
    duration: "1 journée",
    sessions: 1,
    level: "Tous niveaux",
    image: "https://res.klook.com/images/fl_lossy.progressive,q_65/c_fill,w_1280,h_720/w_79,x_14,y_14,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/fbmcmpdwty5asj50o3dw/Servicedespacapillairecor%C3%A9en%C3%A0Singapour.jpg",
    hasOnlineOption: true,
    features: [
      "Techniques coréennes innovantes",
      "Matériel spécialisé inclus",
      "Certification internationale"
    ],
    startDates: ["À venir"]
  }
];

// Liste des packs de formations
const packs: Pack[] = [
  {
    id: 1,
    title: "Pack Head Spa",
    description: "Maîtrisez les deux techniques de Head Spa les plus demandées : japonaise et coréenne.",
    originalPrice: 2200,
    price: 2000,
    priceString: "2 000€",  //présentiel | 1 200€ en ligne
    savings: 200,
    duration: "2 jours",
    level: "Tous niveaux",
    image: "https://4a67542e50.clvaw-cdnwnd.com/e5b8256bbc845ef9f4226f72aa0e1557/200000062-78df378df4/head-spa-porto-sb-academy-lavagem-cabeca-relaxante_F.jpeg?ph=4a67542e50",
    badge: "POPULAIRE",
    badgeColor: "bg-red-500",
    hasOnlineOption: false,
    formations: ["Head Spa Japonais", "Head Spa Coréen"],
    features: [
      "2 techniques complémentaires",
      "Matériel pour les deux formations",
      "Certification double",
      "Suivi personnalisé"
    ],
    startDates: ["15 mars 2026", "20 juin 2026"]
  },
  {
    id: 2,
    title: "Pack Starter",
    description: "Découverte complète des techniques Hydrapure Skin et Peeling Chimique pour un soin professionnel parfait.",
    originalPrice: 1500,
    price: 1200,
    priceString: "1 200€",
    savings: 300,
    duration: "2 jours",
    level: "Débutant",
    image: "https://alfa-laser.com/wp-content/uploads/2020/03/microdermabrasion-1000x625.jpg",
    badge: "ÉCONOMIQUE",
    badgeColor: "bg-green-500",
    hasOnlineOption: false,
    formations: ["Hydrapure Skeen", "Peeling Chimique"],
    features: [
      "Formation complète débutant",
      "Kits de démarrage inclus",
      "Support post-formation",
      "Économie de 300€"
    ],
    startDates: ["10 février 2026", "15 mai 2026"]
  },
  {
    id: 3,
    title: "Pack Booster",
    description: "Formation intensive pour maîtriser Hydrapure Skin, Peeling Chimique et aux Algues, boostez vos compétences beauté.",
    originalPrice: 2100,
    price: 1700,
    priceString: "1 700€",
    savings: 400,
    duration: "3 jours",
    level: "Intermédiaire",
    image: "https://img.freepik.com/photos-gratuite/fille-africaine-femme-canape-dame-estheticienne_1157-48226.jpg?t=st=1767175799~exp=1767179399~hmac=c0a9ee706b78b5c68fba6304b5e8d2a924ce2e11bfe179b0dcd3d5ff9fc3d8c9",
    badge: "EXPERT",
    badgeColor: "bg-purple-500",
    hasOnlineOption: false,
    formations: ["Hydrapure Skeen", "Peeling Chimique", "Peeling aux Algues"],
    features: [
      "3 formations complémentaires",
      "Expertise complète",
      "Matériel professionnel",
      "Économie de 400€"
    ],
    startDates: ["25 janvier 2026", "30 avril 2026"]
  }
];

const Formation = () => {
  const [showModal, setShowModal] = useState(false);
  const [showSessionsModal, setShowSessionsModal] = useState(false);
  const [showAllSessionsModal, setShowAllSessionsModal] = useState(false);
  const [showPerfectionnementModal, setShowPerfectionnementModal] = useState(false);
  const [showPackModal, setShowPackModal] = useState(false);
  const [selectedFormation, setSelectedFormation] = useState<Formation | null>(null);
  const [selectedPack, setSelectedPack] = useState<Pack | null>(null);
  const [activeTab, setActiveTab] = useState<'presentiel' | 'enligne'>('presentiel');
  const [currentPage, setCurrentPage] = useState(1);
  const FORMATIONS_PER_PAGE = 3;

  const openModal = (formation: Formation) => {
    setSelectedFormation(formation);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };
  
  const openSessionsModal = (formation: Formation) => {
    setSelectedFormation(formation);
    setShowSessionsModal(true);
  };

  const closeSessionsModal = () => {
    setShowSessionsModal(false);
  };
  
  const openAllSessionsModal = () => {
    setShowAllSessionsModal(true);
  };

  const closeAllSessionsModal = () => {
    setShowAllSessionsModal(false);
  };

  const openPerfectionnementModal = (formation: Formation) => {
    setSelectedFormation(formation);
    setShowPerfectionnementModal(true);
  };

  const closePerfectionnementModal = () => {
    setShowPerfectionnementModal(false);
  };

  const openPackModal = (pack: Pack) => {
    setSelectedPack(pack);
    setShowPackModal(true);
  };

  const closePackModal = () => {
    setShowPackModal(false);
  };

  // Fonction pour filtrer les formations selon l'onglet actif
  const getFilteredFormations = () => {
    if (activeTab === 'enligne') {
      return formations.filter(formation => formation.hasOnlineOption);
    }
    return formations.filter(formation => !formation.hasOnlineOption);
  };

  // Fonction pour filtrer les packs selon l'onglet actif
  const getFilteredPacks = () => {
    if (activeTab === 'enligne') {
      return packs.filter(pack => pack.hasOnlineOption);
    }
    return packs.filter(pack => !pack.hasOnlineOption);
  };

  // Fonctions de pagination
  const getCurrentPageFormations = () => {
    const filteredFormations = getFilteredFormations();
    const startIndex = (currentPage - 1) * FORMATIONS_PER_PAGE;
    const endIndex = startIndex + FORMATIONS_PER_PAGE;
    return filteredFormations.slice(startIndex, endIndex);
  };

  const getTotalPages = () => {
    const filteredFormations = getFilteredFormations();
    return Math.ceil(filteredFormations.length / FORMATIONS_PER_PAGE);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    // Scroll vers le haut de la section formations
    document.getElementById('formations-section')?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < getTotalPages()) {
      goToPage(currentPage + 1);
    }
  };

  // Réinitialiser la page quand on change d'onglet
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-gradient-to-br from-gray-50 via-white to-primary/5 rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 xl:p-20 mb-8 md:mb-16 overflow-hidden"
        >
          {/* Éléments décoratifs */}
          <div className="absolute top-4 left-4 md:top-10 md:left-10 w-12 h-12 md:w-20 md:h-20 bg-primary/10 rounded-full animate-pulse" />
          <div className="absolute top-8 right-8 md:top-20 md:right-20 w-10 h-10 md:w-16 md:h-16 bg-primary/5 rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-4 left-8 md:bottom-10 md:left-20 w-8 h-8 md:w-12 md:h-12 bg-primary/10 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-8 right-4 md:bottom-20 md:right-10 w-14 h-14 md:w-24 md:h-24 bg-primary/5 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
          
          {/* Badges décoratifs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="hidden md:block absolute top-4 right-4 md:top-8 md:right-8 bg-white/80 backdrop-blur-sm px-2 py-1 md:px-4 md:py-2 rounded-full border border-primary/10 text-xs md:text-sm font-medium text-primary"
          >
            🎓 Certifiant
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="hidden md:block absolute bottom-4 left-4 md:bottom-8 md:left-8 bg-white/80 backdrop-blur-sm px-2 py-1 md:px-4 md:py-2 rounded-full border border-primary/10 text-xs md:text-sm font-medium text-primary"
          >
            👥 8 max
          </motion.div>
          
          <div className="relative z-10 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6"
            >
              <span className="bg-gradient-to-r from-primary via-primary to-primary-dark bg-clip-text text-transparent">
                Devenez Expert en
              </span>
              <br />
              <span className="text-gray-800">Plasma Froid</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 md:px-0"
            >
              Des formations professionnelles certifiantes pour maîtriser les techniques de pointe du plasma froid russe avec un accompagnement personnalisé
            </motion.p>
          </div>
        </motion.div>

        {/* Pourquoi nous choisir */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-16"
        >
          <h2 className="text-2xl font-bold mb-8 text-center">Pourquoi choisir nos <span className="text-primary">formations</span> ?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 rounded-xl bg-gray-50">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <GraduationCap size={32} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-gray-800">Expertise reconnue</h3>
              <p className="text-gray-600 leading-relaxed">
                Formateurs certifiés avec plusieurs années d'expérience dans le domaine du plasma froid
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 rounded-xl bg-gray-50">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Users size={32} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-gray-800">Groupes restreints</h3>
              <p className="text-gray-600 leading-relaxed">
                Maximum 8 participants par session pour un apprentissage personnalisé et une attention individuelle
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 rounded-xl bg-gray-50">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <CheckCircle size={32} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-gray-800">Certification officielle</h3>
              <p className="text-gray-600 leading-relaxed">
                Repartez avec une certification reconnue dans le secteur et un accompagnement post-formation
              </p>
            </div>
          </div>
        </motion.div>

        {/* Nos formations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-16"
          id="formations-section"
        >
          <h2 className="text-2xl font-bold mb-8 text-center">Nos <span className="text-primary">programmes</span> de formation</h2>
          
          {/* Onglets Présentiel/En ligne */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-lg p-1 shadow-md">
              <button
                onClick={() => setActiveTab('presentiel')}
                className={`flex items-center gap-2 px-6 py-3 rounded-md font-medium transition-all ${
                  activeTab === 'presentiel'
                    ? 'bg-primary text-white shadow-md'
                    : 'text-gray-600 hover:text-primary'
                }`}
              >
                <MapPin size={18} />
                Formations Présentiel
              </button>
              <button
                onClick={() => setActiveTab('enligne')}
                className={`flex items-center gap-2 px-6 py-3 rounded-md font-medium transition-all ${
                  activeTab === 'enligne'
                    ? 'bg-primary text-white shadow-md'
                    : 'text-gray-600 hover:text-primary'
                }`}
              >
                <Monitor size={18} />
                Formations En ligne
              </button>
            </div>
          </div>

          {/* Affichage du nombre total de formations */}
          <div className="text-center mb-6">
            <p className="text-gray-600">
              {getFilteredFormations().length} formation{getFilteredFormations().length > 1 ? 's' : ''} disponible{getFilteredFormations().length > 1 ? 's' : ''} 
              {activeTab === 'enligne' ? ' en ligne' : ' en présentiel'}
            </p>
          </div>
          
          {/* Grid en 3 colonnes pour les formations avec pagination */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[600px]">
            {getCurrentPageFormations().map((formation) => (
              <div 
                key={formation.id} 
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={formation.image} 
                    alt={formation.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      {formation.level}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-2 line-clamp-2">{formation.title}</h3>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3">{formation.description}</p>
                  
                  <div className="flex flex-wrap gap-3 mb-4">
                    <div className="flex items-center gap-1 text-sm text-gray-700">
                      <Clock size={14} className="text-primary" />
                      <span>{formation.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-700">
                      <Calendar size={14} className="text-primary" />
                      <span>{formation.sessions} sessions</span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex items-center gap-1 text-sm font-semibold text-primary">
                      <Star size={14} className="text-primary" />
                      <span>{formation.priceString}</span>
                    </div>
                  </div>

                  {/* Section Perfectionnement */}
                  {formation.perfectionnement && (
                    <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Award size={18} className="text-primary" />
                        <h4 className="font-semibold text-gray-800">Perfectionnement disponible</h4>
                      </div>
                      <p className="text-gray-700 text-sm mb-3">{formation.perfectionnement.title}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-xs text-gray-600">
                          <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {formation.perfectionnement.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star size={12} />
                            {formation.perfectionnement.priceString}
                          </span>
                        </div>
                        <button 
                          onClick={() => openPerfectionnementModal(formation)}
                          className="bg-primary text-white px-3 py-1 rounded-md text-xs font-medium hover:bg-primary-dark transition-colors flex items-center gap-1"
                        >
                          <Zap size={12} />
                          Détails
                        </button>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center">
                      <button 
                        onClick={() => openModal(formation)}
                        className="flex items-center gap-2 text-primary font-medium hover:underline text-sm"
                      >
                        Voir détails
                        <ArrowRight size={14} />
                      </button>
                      
                      <button 
                        onClick={() => openSessionsModal(formation)}
                        className="flex items-center gap-2 text-primary font-medium hover:underline text-sm"
                      >
                        <CalendarDays size={14} />
                        Sessions
                      </button>
                    </div>
                    
                    <Link 
                      to="/contact" 
                      className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-dark transition-colors w-full text-center"
                    >
                      S'inscrire
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Système de pagination */}
          {getTotalPages() > 1 && (
            <div className="flex justify-center items-center mt-12 gap-4">
              {/* Bouton Précédent */}
              <button
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  currentPage === 1
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-primary border border-primary hover:bg-primary hover:text-white shadow-md'
                }`}
              >
                <ChevronLeft size={18} />
                Précédent
              </button>

              {/* Numéros de pages */}
              <div className="flex gap-2">
                {Array.from({ length: getTotalPages() }, (_, index) => {
                  const pageNumber = index + 1;
                  return (
                    <button
                      key={pageNumber}
                      onClick={() => goToPage(pageNumber)}
                      className={`w-10 h-10 rounded-lg font-medium transition-all ${
                        currentPage === pageNumber
                          ? 'bg-primary text-white shadow-md'
                          : 'bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  );
                })}
              </div>

              {/* Bouton Suivant */}
              <button
                onClick={goToNextPage}
                disabled={currentPage === getTotalPages()}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  currentPage === getTotalPages()
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-primary border border-primary hover:bg-primary hover:text-white shadow-md'
                }`}
              >
                Suivant
                <ChevronRight size={18} />
              </button>
            </div>
          )}

          {/* Message si aucune formation */}
          {getFilteredFormations().length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <Monitor size={32} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Aucune formation disponible
              </h3>
              <p className="text-gray-600">
                Aucune formation {activeTab === 'enligne' ? 'en ligne' : 'en présentiel'} n'est actuellement disponible.
              </p>
            </div>
          )}
        </motion.div>

        {/* Section Packs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold mb-8 text-center">Nos <span className="text-primary">packs</span> de formations</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Économisez en combinant plusieurs formations ! Nos packs vous offrent un tarif préférentiel pour développer vos compétences de manière complète.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {getFilteredPacks().map((pack) => (
              <div key={pack.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={pack.image} 
                    alt={pack.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{pack.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      pack.badge === 'POPULAIRE' 
                        ? 'bg-primary text-white' 
                        : pack.badge === 'ÉCONOMIQUE'
                        ? 'bg-primary/10 text-primary border border-primary'
                        : 'bg-primary/20 text-primary border border-primary'
                    }`}>
                      {pack.badge}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{pack.description}</p>
                  
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-2xl font-bold text-gray-800">{pack.priceString}</div>
                    {pack.originalPrice && (
                      <div className="flex items-center gap-2">
                        <span className="text-lg text-gray-400 line-through">{pack.originalPrice}€</span>
                        <span className="bg-primary text-white px-2 py-1 rounded-full text-xs font-bold">
                          -{pack.savings}€
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap gap-3 mb-6">
                    <div className="flex items-center gap-1 text-sm text-gray-700">
                      <Clock size={14} className="text-primary" />
                      <span>{pack.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-700">
                      <Star size={14} className="text-primary" />
                      <span>{pack.level}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    <button 
                      onClick={() => openPackModal(pack)}
                      className="flex items-center gap-2 text-primary font-medium hover:underline"
                    >
                      Voir les détails
                      <ArrowRight size={16} />
                    </button>
                    
                    <Link 
                      to="/contact" 
                      className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-dark transition-colors w-full text-center"
                    >
                      Choisir ce pack
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Témoignages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-16"
        >
          <h2 className="text-2xl font-bold mb-8 text-center">Ce que disent nos <span className="text-primary">étudiants</span></h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sophie Martin",
                role: "Esthéticienne indépendante",
                testimonial: "Cette formation a transformé mon activité. J'ai pu proposer de nouveaux services premium à mes clients et augmenter mon chiffre d'affaires de 40% en seulement 3 mois.",
                avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1"
              },
              {
                name: "Thomas Dubois",
                role: "Propriétaire de salon de beauté",
                testimonial: "La qualité de l'enseignement est exceptionnelle. Les formateurs sont de vrais experts qui partagent généreusement leur savoir-faire et leurs astuces professionnelles.",
                avatar: "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1"
              },
              {
                name: "Amina Koné",
                role: "Infirmière esthétique",
                testimonial: "Formation complète et pratique. J'ai particulièrement apprécié les sessions pratiques sur modèles qui m'ont permis de gagner en confiance avant de traiter mes propres patients.",
                avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1"
              }
            ].map((testimonial, index) => (
              <div key={index} className="p-6 rounded-xl bg-gray-50 relative">
                <div className="absolute -top-6 left-6 w-12 h-12 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="pt-6">
                  <p className="text-gray-600 italic mb-6 leading-relaxed">"{testimonial.testimonial}"</p>
                  <div>
                    <h4 className="font-semibold"><span className="text-primary">{testimonial.name}</span></h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="bg-primary rounded-2xl shadow-lg p-8 text-white text-center"
        >
          <h2 className="text-2xl font-bold mb-4">Prêt à développer vos compétences ?</h2>
          <p className="mb-8 max-w-2xl mx-auto leading-relaxed">
            Rejoignez nos formations certifiantes et devenez un expert reconnu dans le domaine du plasma froid. 
            Places limitées à 8 participants par session pour garantir un apprentissage optimal.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/contact" 
              className="bg-white text-primary px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Demander des informations
            </Link>
            
            <button 
              onClick={openAllSessionsModal}
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              <span className="flex items-center justify-center gap-2">
                <CalendarDays size={18} />
                Voir les prochaines sessions
              </span>
            </button>
          </div>
        </motion.div>
      </main>

      {/* Modal détails formation */}
      <AnimatePresence>
        {showModal && selectedFormation && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={selectedFormation.image} 
                  alt={selectedFormation.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <button 
                  onClick={closeModal}
                  className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white w-8 h-8 rounded-full hover:bg-white/40 transition-colors flex items-center justify-center text-xl font-bold"
                >
                  ×
                </button>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium">
                    {selectedFormation.level}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-2">{selectedFormation.title}</h3>
                </div>
              </div>
              
              <div className="p-8">
                <p className="text-gray-600 mb-8 text-lg leading-relaxed">{selectedFormation.description}</p>
                
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-semibold text-xl mb-4 flex items-center gap-2">
                      <FileText size={20} className="text-primary" />
                      Détails de la formation
                    </h4>
                    
                    <ul className="space-y-3">
                      <li className="flex items-center gap-3">
                        <Clock size={18} className="text-primary" />
                        <span><strong>Durée :</strong> {selectedFormation.duration}</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Calendar size={18} className="text-primary" />
                        <span><strong>Sessions :</strong> {selectedFormation.sessions} journées</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Users size={18} className="text-primary" />
                        <span><strong>Participants :</strong> 8 maximum</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Star size={18} className="text-primary" />
                        <span><strong>Niveau :</strong> {selectedFormation.level}</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Star size={18} className="text-primary font-bold" />
                        <span><strong>Prix :</strong> {selectedFormation.priceString}</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-xl mb-4 flex items-center gap-2">
                      <CheckCircle size={20} className="text-primary" />
                      Ce qui est inclus
                    </h4>
                    
                    <ul className="space-y-3">
                      {selectedFormation.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <CheckCircle size={18} className="text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Section Perfectionnement dans le modal */}
                {selectedFormation.perfectionnement && (
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 mb-8 border border-amber-200">
                    <h4 className="font-semibold text-xl mb-4 flex items-center gap-2 text-amber-800">
                      <Award size={20} className="text-amber-600" />
                      Formation de perfectionnement disponible
                    </h4>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-medium text-amber-800 mb-3 text-lg">{selectedFormation.perfectionnement.title}</h5>
                        <ul className="space-y-2">
                          <li className="flex items-center gap-2 text-amber-700">
                            <Clock size={16} className="text-amber-600" />
                            <span><strong>Durée :</strong> {selectedFormation.perfectionnement.duration}</span>
                          </li>
                          <li className="flex items-center gap-2 text-amber-700">
                            <Star size={16} className="text-amber-600" />
                            <span><strong>Prix :</strong> {selectedFormation.perfectionnement.priceString}</span>
                          </li>
                        </ul>
                      </div>
                      
                      <div>
                        <h6 className="font-medium text-amber-800 mb-3">Prochaines dates :</h6>
                        <div className="space-y-2">
                          {selectedFormation.perfectionnement.startDates.map((date, index) => (
                            <div key={index} className="text-sm text-amber-700 bg-amber-100 px-3 py-2 rounded-lg">
                              {date}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="mb-8">
                  <h4 className="font-semibold text-xl mb-4 flex items-center gap-2">
                    <Calendar size={20} className="text-primary" />
                    Prochaines sessions
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {selectedFormation.startDates.map((date, index) => (
                      <div 
                        key={index}
                        className="border-2 border-gray-200 rounded-xl p-4 text-center hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer"
                      >
                        {date}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between items-center border-t pt-6">
                  <button 
                    onClick={closeModal}
                    className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    Fermer
                  </button>
                  
                  <Link 
                    to="/contact" 
                    className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
                  >
                    <Mail size={16} />
                    Demander des informations
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Perfectionnement amélioré pour mobile */}
      <AnimatePresence>
        {showPerfectionnementModal && selectedFormation && selectedFormation.perfectionnement && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-2xl max-h-[95vh] overflow-hidden"
            >
              <div className="bg-primary p-4 sm:p-6 text-white">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                    <Award size={18} />
                    <span className="hidden sm:inline">Formation de</span> Perfectionnement
                  </h3>
                  <button 
                    onClick={closePerfectionnementModal}
                    className="bg-white/20 text-white w-8 h-8 rounded-full hover:bg-white/40 transition-colors flex items-center justify-center text-xl font-bold"
                  >
                    ×
                  </button>
                </div>
              </div>
              
              <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(95vh-80px)]">
                <div className="mb-4 sm:mb-6">
                  <h4 className="text-lg sm:text-xl font-semibold mb-2 text-gray-800">{selectedFormation.perfectionnement.title}</h4>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Approfondissez vos compétences acquises lors de la formation initiale "{selectedFormation.title}" 
                    avec cette session de perfectionnement avancée.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div>
                    <h5 className="font-semibold mb-3 flex items-center gap-2 text-base sm:text-lg">
                      <Zap size={16} className="text-primary" />
                      Détails du perfectionnement
                    </h5>
                    
                    <ul className="space-y-2 text-sm sm:text-base">
                      <li className="flex items-center gap-2">
                        <Clock size={14} className="text-primary" />
                        <span><strong>Durée :</strong> {selectedFormation.perfectionnement.duration}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Star size={14} className="text-primary" />
                        <span><strong>Prix :</strong> {selectedFormation.perfectionnement.priceString}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Users size={14} className="text-primary" />
                        <span><strong>Participants :</strong> 6 maximum</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle size={14} className="text-primary" />
                        <span><strong>Prérequis :</strong> Formation initiale complétée</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold mb-3 flex items-center gap-2 text-base sm:text-lg">
                      <Calendar size={16} className="text-primary" />
                      Prochaines dates
                    </h5>
                    
                    <div className="space-y-2">
                      {selectedFormation.perfectionnement.startDates.map((date, index) => (
                        <div 
                          key={index}
                          className="border border-gray-200 rounded-lg p-2 sm:p-3 bg-gray-50 text-center hover:bg-gray-100 transition-colors text-sm sm:text-base"
                        >
                          <span className="font-medium text-gray-800">{date}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
                  <h5 className="font-semibold text-gray-800 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <CheckCircle size={14} />
                    Avantages du perfectionnement
                  </h5>
                  <ul className="text-xs sm:text-sm text-gray-700 space-y-1">
                    <li>• Techniques avancées et cas complexes</li>
                    <li>• Suivi personnalisé post-formation</li>
                    <li>• Certification de niveau expert</li>
                    <li>• Accès à la communauté des praticiens avancés</li>
                  </ul>
                </div>
                
                <div className="flex flex-col sm:flex-row justify-between items-center border-t pt-4 sm:pt-6 gap-3">
                  <button 
                    onClick={closePerfectionnementModal}
                    className="w-full sm:w-auto border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm sm:text-base"
                  >
                    Fermer
                  </button>
                  
                  <Link 
                    to="/contact" 
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors text-sm sm:text-base"
                  >
                    <Mail size={14} />
                    S'inscrire au perfectionnement
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Pack */}
      <AnimatePresence>
        {showPackModal && selectedPack && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={selectedPack.image} 
                  alt={selectedPack.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className={`absolute top-4 right-4 ${selectedPack.badgeColor} text-white px-4 py-2 rounded-full text-sm font-bold`}>
                  {selectedPack.badge}
                </div>
                <button 
                  onClick={closePackModal}
                  className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white w-8 h-8 rounded-full hover:bg-white/40 transition-colors flex items-center justify-center text-xl font-bold"
                >
                  ×
                </button>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white">{selectedPack.title}</h3>
                </div>
              </div>
              
              <div className="p-8">
                <p className="text-gray-600 mb-8 text-lg leading-relaxed">{selectedPack.description}</p>
                
                {/* Prix avec économie */}
                <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6 mb-8 border-2 border-emerald-200">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-3xl font-bold text-emerald mb-2">{selectedPack.priceString}</div>
                      <div className="flex items-center gap-3">
                        <span className="text-xl text-gray-400 line-through">{selectedPack.originalPrice}€</span>
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full font-bold">
                          Économie {selectedPack.savings}€
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-emerald font-semibold">{selectedPack.duration}</div>
                      <div className="text-gray-600">{selectedPack.level}</div>
                    </div>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-semibold text-xl mb-4 flex items-center gap-2">
                      <Package size={20} className="text-emerald" />
                      Formations incluses
                    </h4>
                    
                    <ul className="space-y-3">
                      {selectedPack.formations.map((formation, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <CheckCircle size={18} className="text-emerald" />
                          <span className="font-medium">{formation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-xl mb-4 flex items-center gap-2">
                      <Sparkles size={20} className="text-emerald" />
                      Avantages du pack
                    </h4>
                    
                    <ul className="space-y-3">
                      {selectedPack.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <CheckCircle size={18} className="text-emerald" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="mb-8">
                  <h4 className="font-semibold text-xl mb-4 flex items-center gap-2">
                    <Calendar size={20} className="text-emerald" />
                    Prochaines sessions
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedPack.startDates.map((date, index) => (
                      <div 
                        key={index}
                        className="border-2 border-emerald-200 rounded-xl p-4 text-center hover:border-emerald hover:bg-emerald/5 transition-colors cursor-pointer"
                      >
                        <span className="font-medium text-emerald">{date}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between items-center border-t pt-6">
                  <button 
                    onClick={closePackModal}
                    className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    Fermer
                  </button>
                  
                  <Link 
                    to="/contact" 
                    className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
                  >
                    <Mail size={16} />
                    Choisir ce pack
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal des prochaines sessions */}
      <AnimatePresence>
        {showSessionsModal && selectedFormation && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden"
            >
              <div className="bg-gradient-to-r from-primary to-primary-dark p-6 text-white">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <CalendarDays size={20} />
                    Calendrier des sessions
                  </h3>
                  <button 
                    onClick={closeSessionsModal}
                    className="bg-white/20 text-white w-8 h-8 rounded-full hover:bg-white/40 transition-colors flex items-center justify-center text-xl font-bold"
                  >
                    ×
                  </button>
                </div>
              </div>
              
              <div className="p-8">
                <h4 className="text-xl font-semibold mb-6 text-gray-800">{selectedFormation.title}</h4>
                
                <div className="mb-8">
                  <p className="text-gray-600 mb-4 text-lg">
                    <span className="font-medium">Durée :</span> {selectedFormation.duration} | 
                    <span className="font-medium">Niveau :</span> {selectedFormation.level}
                  </p>
                </div>
                
                <div className="mb-8">
                  <h5 className="font-medium text-gray-800 mb-6 flex items-center gap-2 text-lg">
                    <Calendar size={20} className="text-primary" />
                    Prochaines dates disponibles
                  </h5>
                  
                  <div className="grid gap-4">
                    {selectedFormation.startDates.map((date, index) => (
                      <div 
                        key={index}
                        className="border-2 border-gray-200 rounded-xl p-6 flex items-center justify-between hover:border-primary hover:bg-primary/5 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <Calendar size={28} />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800 text-lg">{date}</p>
                            <p className="text-gray-500">Places limitées à 8 participants</p>
                          </div>
                        </div>
                        <Link 
                          to="/contact" 
                          className="bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-dark transition-colors"
                        >
                          Réserver
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-6 border-t">
                  <button 
                    onClick={closeSessionsModal}
                    className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    Fermer
                  </button>
                  
                  <Link 
                    to="/contact" 
                    className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
                  >
                    <Mail size={16} />
                    Demander des informations
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {/* Modal de toutes les sessions */}
      <AnimatePresence>
        {showAllSessionsModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="bg-gradient-to-r from-primary to-primary-dark p-6 text-white sticky top-0 z-10">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <CalendarDays size={20} />
                    Calendrier complet des formations
                  </h3>
                  <button 
                    onClick={closeAllSessionsModal}
                    className="bg-white/20 text-white w-8 h-8 rounded-full hover:bg-white/40 transition-colors flex items-center justify-center text-xl font-bold"
                  >
                    ×
                  </button>
                </div>
              </div>
              
              <div className="p-8">
                <p className="text-gray-600 mb-8 text-lg">
                  Consultez nos prochaines sessions de formation et réservez votre place dès maintenant.
                  Toutes nos formations sont limitées à 8 participants pour garantir un apprentissage optimal.
                </p>
                
                {formations.map((formation) => (
                  <div key={formation.id} className="mb-12">
                    <div className="flex items-center gap-6 mb-6">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden">
                        <img 
                          src={formation.image} 
                          alt={formation.title} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-gray-800 mb-2">{formation.title}</h4>
                        <p className="text-gray-500">
                          {formation.duration} | {formation.level} | {formation.priceString}
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4 mb-8">
                      {formation.startDates.map((date, index) => (
                        <div 
                          key={index}
                          className="border-2 border-gray-200 rounded-xl p-4 flex items-center justify-between hover:border-primary hover:bg-primary/5 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                              <Calendar size={24} />
                            </div>
                            <div>
                              <p className="font-medium text-gray-800">{date}</p>
                              <p className="text-sm text-gray-500">Places disponibles</p>
                            </div>
                          </div>
                          <Link 
                            to="/contact" 
                            className="bg-primary text-white px-4 py-2 rounded-xl font-medium hover:bg-primary-dark transition-colors"
                          >
                            Réserver
                          </Link>
                        </div>
                      ))}
                    </div>

                    {/* Affichage du perfectionnement dans le modal global */}
                    {formation.perfectionnement && (
                      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 mb-8 border-2 border-amber-200">
                        <div className="flex items-center justify-between mb-3">
                          <h5 className="font-medium text-amber-800 flex items-center gap-2">
                            <Award size={18} className="text-amber-600" />
                            Perfectionnement disponible
                          </h5>
                          <span className="text-sm text-amber-600 bg-amber-100 px-3 py-1 rounded-full font-medium">
                            {formation.perfectionnement.priceString}
                          </span>
                        </div>
                        <div className="grid md:grid-cols-2 gap-3">
                          {formation.perfectionnement.startDates.map((date, index) => (
                            <div key={index} className="text-sm text-amber-700 bg-amber-100 px-3 py-2 rounded-lg">
                              {date}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {formation !== formations[formations.length - 1] && (
                      <div className="border-b-2 border-gray-200 my-8"></div>
                    )}
                  </div>
                ))}
                
                <div className="flex justify-between items-center pt-6 border-t-2 mt-8">
                  <button 
                    onClick={closeAllSessionsModal}
                    className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    Fermer
                  </button>
                  
                  <Link 
                    to="/contact" 
                    className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
                  >
                    <Mail size={16} />
                    Demander des informations
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Formation;