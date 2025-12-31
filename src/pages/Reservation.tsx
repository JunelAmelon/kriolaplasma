import { useState,FC, SVGProps} from 'react';
import { Calendar, Clock, Star, Shield, Award, Phone, ChevronRight, Check, ShoppingBag, Zap, Sun, Brain, Scissors, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Interface pour le type Service
interface Service {
  id: number;
  title: string;
  description: string;
  results?: string;
  price: string;
  duration: string;
  benefits?: string[];
  image: string;
  rating?: number;
  icon?: FC<SVGProps<SVGSVGElement>>;
  category?: string;
}

// Interface pour les réservations
interface ReservationItemData {
  serviceId: number;
  serviceName: string;
  date: string;
  time: string;
  duration: string;
  price: string;
  image: string;
}

// Liste des services disponibles pour la réservation
const services: Service[] = [
  {
    id: 1,
    title: "Plasma Combo",
    description: "Traitement premium combinant plusieurs techniques de plasma froid pour un résultat optimal sur l'ensemble du visage.",
    results: "Peau visiblement rajeunie, rides atténuées, teint unifié et éclat retrouvé en une seule séance.",
    price: "Sur devis",
    duration: "90 min",
    benefits: [
      "Traitement complet multi-zones",
      "Résultats immédiats visibles",
      "Protocole personnalisé"
    ],
    image: "https://store.epotam.com/img/cms/Protocolos/Plasma-froid/protocole-plasma-froid_1.jpg",
    rating: 5.0,
    icon: Zap,
    category: "Premium"
  },
  {
    id: 2,
    title: "Nettoyage Complet de la Peau",
    description: "Purification profonde de la peau éliminant impuretés, points noirs et cellules mortes pour une peau parfaitement nette.",
    results: "Peau purifiée, pores resserrés, teint lumineux et texture lisse au toucher.",
    price: "À partir de 180€",
    duration: "60 min",
    benefits: [
      "Extraction des impuretés",
      "Pores visiblement resserrés",
      "Éclat immédiat"
    ],
    image: "https://www.yonko-spa.fr/data/imgProduit/1600x1600/34548-001.jpg",
    rating: 4.8,
    icon: Shield,
    category: "Nettoyage"
  },
  {
    id: 3,
    title: "Peeling aux Algues",
    description: "Exfoliation naturelle douce utilisant les propriétés régénérantes des algues marines pour renouveler l'épiderme.",
    results: "Peau renouvelée, texture affinée, taches atténuées et hydratation optimale.",
    price: "À partir de 150€",
    duration: "45 min",
    benefits: [
      "Exfoliation 100% naturelle",
      "Renouvellement cellulaire",
      "Hydratation marine"
    ],
    image: "https://static.wixstatic.com/media/11062b_ee4c6f7007fb49b5ab00657a5be9471a~mv2.jpg/v1/fill/w_640,h_458,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/11062b_ee4c6f7007fb49b5ab00657a5be9471a~mv2.jpg",
    rating: 4.7,
    icon: Sun,
    category: "Peeling"
  },
  {
    id: 4,
    title: "Head Spa",
    description: "Techniques japonaises et coréennes de relaxation du cuir chevelu combinant massage, soins et détente profonde.",
    results: "Cuir chevelu détendu, circulation stimulée, cheveux fortifiés et stress évacué.",
    price: "À partir de 120€",
    duration: "50 min",
    benefits: [
      "Relaxation profonde garantie",
      "Stimulation de la pousse",
      "Techniques ancestrales"
    ],
    image: "https://www.rpurmarseille.fr/public/img/big/IMG0422jpeg_679944b2e4c81.jpeg",
    rating: 4.9,
    icon: Brain,
    category: "Bien-être"
  },
  {
    id: 6,
    title: "Hydraskin",
    description: "Soin d'hydratation intensive utilisant des actifs de pointe pour restaurer la barrière cutanée.",
    results: "Peau intensément hydratée, confort retrouvé, rides de déshydratation effacées.",
    price: "À partir de 130€",
    duration: "50 min",
    benefits: [
      "Hydratation 48h garantie",
      "Barrière cutanée restaurée",
      "Confort immédiat"
    ],
    image: "https://alfa-laser.com/wp-content/uploads/2020/03/mesotherapie-sans-aiguille-1000x625.jpg",
    rating: 4.8,
    icon: Shield,
    category: "Hydratation"
  },
  {
    id: 7,
    title: "Hydrayoung Skin",
    description: "Traitement anti-âge révolutionnaire combinant hydratation et stimulation cellulaire pour une peau plus jeune.",
    results: "Peau visiblement rajeunie, fermeté retrouvée, rides lissées et éclat de jeunesse.",
    price: "À partir de 170€",
    duration: "65 min",
    benefits: [
      "Effet anti-âge immédiat",
      "Stimulation du collagène",
      "Fermeté restaurée"
    ],
    image: "https://thumbs.dreamstime.com/b/face-skincare-beauty-black-woman-using-serum-antiaging-her-skin-studio-orange-background-face-skincare-259251102.jpg",
    rating: 4.9,
    icon: Clock,
    category: "Anti-âge"
  },
  {
    id: 8,
    title: "Rituel Découverte",
    description: "Premier soin idéal pour découvrir nos techniques et déterminer le protocole le mieux adapté à votre peau.",
    results: "Diagnostic complet de votre peau et première amélioration visible de l'éclat.",
    price: "À partir de 90€",
    duration: "40 min",
    benefits: [
      "Diagnostic personnalisé",
      "Découverte des techniques",
      "Prix découverte"
    ],
    image: "https://www.lecocondeclea.fr/Files/26668/Img/22/atelier-des-delices-pause-relaxante-extreme-zoom.jpg",
    rating: 4.5,
    icon: Sun,
    category: "Découverte"
  },
  {
    id: 9,
    title: "Rituel Prestige",
    description: "Soin haut de gamme combinant les meilleures techniques pour une expérience luxueuse et des résultats exceptionnels.",
    results: "Transformation complète : peau sublimée, rides effacées, éclat incomparable.",
    price: "À partir de 250€",
    duration: "90 min",
    benefits: [
      "Expérience luxueuse",
      "Résultats exceptionnels",
      "Techniques premium"
    ],
    image: "https://www.lecocondeclea.fr/Files/26668/Img/22/atelier-des-delices-pause-relaxante-extreme-zoom.jpg",
    rating: 5.0,
    icon: Award,
    category: "Premium"
  },
  {
    id: 10,
    title: "Rituel Signature",
    description: "Soin personnalisé créé spécialement selon vos besoins et objectifs esthétiques spécifiques.",
    results: "Résultats sur-mesure adaptés à vos attentes et type de peau unique.",
    price: "À partir de 200€",
    duration: "75 min",
    benefits: [
      "Protocole sur-mesure",
      "Adaptation complète",
      "Suivi personnalisé"
    ],
    image: "https://www.lecocondeclea.fr/Files/26668/Img/22/atelier-des-delices-pause-relaxante-extreme-zoom.jpg",
    rating: 4.8,
    icon: Scissors,
    category: "Sur-mesure"
  },
  {
    id: 11,
    title: "Rituel Coréen",
    description: "Protocole traditionnel coréen modernisé alliant techniques ancestrales et technologies de pointe.",
    results: "Peau éclatante façon 'glass skin', hydratation optimale et jeunesse retrouvée.",
    price: "À partir de 180€",
    duration: "70 min",
    benefits: [
      "Technique 'Glass Skin'",
      "Tradition modernisée",
      "Éclat exceptionnel"
    ],
    image: "https://www.kpops-lifestyle.com/wp-content/uploads/2024/08/1724196326_rituel-de-beaute-coreen-guide-complet-du-soin-de-la-peau-1024x701.jpg",
    rating: 4.9,
    icon: Brain,
    category: "Traditionnel"
  },
  {
    id: 12,
    title: "Soin Anti-Acné",
    description: "Traitement spécialisé pour éliminer boutons, points noirs et prévenir les récidives avec des actifs purifiants.",
    results: "Peau nette, boutons éliminés, pores purifiés et prévention des récidives.",
    price: "À partir de 160€",
    duration: "40 min",
    benefits: [
      "Élimination des boutons",
      "Prévention récidives",
      "Peau assainie"
    ],
    image: "https://www.lm-natura.com/wp-content/uploads/2023/09/Acne-severe-cover-660x402.jpg",
    rating: 4.7,
    icon: Shield,
    category: "Problématique"
  },
  {
    id: 13,
    title: "Lifting du Regard",
    description: "Traitement spécialisé du contour des yeux pour lifter, raffermir et illuminer le regard instantanément.",
    results: "Regard ouvert et rajeuni, paupières liftées, rides du contour effacées.",
    price: "À partir de 200€",
    duration: "35 min",
    benefits: [
      "Effet lifting immédiat",
      "Regard rajeuni",
      "Paupières raffermies"
    ],
    image: "https://chirurgieesthetiquelavocat.com/images/questions-frequentes/lifting-paupieres-bordeaux.jpg",
    rating: 4.9,
    icon: Scissors,
    category: "Regard"
  },
  {
    id: 14,
    title: "Soin Visage Complet",
    description: "Traitement global 3-en-1 combinant nettoyage, soin et protection pour une peau parfaitement entretenue.",
    results: "Peau nettoyée, nourrie et protégée avec un éclat naturel retrouvé.",
    price: "À partir de 140€",
    duration: "55 min",
    benefits: [
      "Soin 3-en-1 complet",
      "Nettoyage + Soin + Protection",
      "Éclat naturel"
    ],
    image: "https://www.bainsdecluny.fr/wp-content/uploads/2024/09/Design-sans-titre-1.png",
    rating: 4.6,
    icon: Sun,
    category: "Complet"
  },
  {
    id: 15,
    title: "Hydrakids",
    description: "Soin spécialement conçu pour les enfants avec des produits doux et adaptés à leur peau délicate.",
    results: "Peau d'enfant protégée, hydratée et apaisée en toute sécurité.",
    price: "À partir de 60€",
    duration: "30 min",
    benefits: [
      "Spécial enfants",
      "Produits ultra-doux",
      "Sécurité garantie"
    ],
    image: "https://www.novakid.fr/blog/wp-content/uploads/2023/05/342970862_2062060560651766_3594670216634424754_n.jpg",
    rating: 4.8,
    icon: Shield,
    category: "Enfants"
  },
  {
    id: 16,
    title: "Soin Sourire",
    description: "Traitement spécialisé de la zone péri-buccale pour lisser les rides du sourire et redonner jeunesse aux lèvres.",
    results: "Sourire rajeuni, rides du sourire atténuées, lèvres repulpées naturellement.",
    price: "À partir de 180€",
    duration: "40 min",
    benefits: [
      "Rides du sourire effacées",
      "Lèvres repulpées",
      "Sourire rajeuni"
    ],
    image: "https://media.istockphoto.com/id/1289221186/fr/photo/femme-naturel-de-beaut%C3%A9-riant-avec-la-joie.jpg?s=612x612&w=0&k=20&c=dMY7HywEM19TkBkY5FLfg80U2xUti7KCyHy3jQX7jqA=",
    rating: 4.7,
    icon: Scissors,
    category: "Spécialisé"
  },
  {
    id: 17,
    title: "Traitement Nez",
    description: "Correction non-chirurgicale du nez pour affiner, redresser ou harmoniser sans intervention invasive.",
    results: "Nez harmonisé, profil amélioré, résultat naturel sans chirurgie.",
    price: "À partir de 190€",
    duration: "30 min",
    benefits: [
      "Correction sans chirurgie",
      "Résultat naturel",
      "Profil harmonisé"
    ],
    image: "https://img.freepik.com/premium-photo/woman-beauty-portrait_864595-361.jpg",
    rating: 4.8,
    icon: Brain,
    category: "Correction"
  },
  {
    id: 18,
    title: "Soin Post-Grossesse",
    description: "Traitement spécialisé pour retrouver la fermeté du ventre et atténuer les vergetures après la grossesse.",
    results: "Ventre raffermie, vergetures atténuées, peau tonifiée et confiance retrouvée.",
    price: "À partir de 200€",
    duration: "60 min",
    benefits: [
      "Ventre raffermie",
      "Vergetures atténuées",
      "Confiance retrouvée"
    ],
    image: "https://static.wixstatic.com/media/92ff3c_e73e59a53a2f4e42aa28513f63624e33~mv2.jpg/v1/fill/w_480,h_320,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/92ff3c_e73e59a53a2f4e42aa28513f63624e33~mv2.jpg",
    rating: 4.9,
    icon: Award,
    category: "Post-grossesse"
  },
  {
    id: 19,
    title: "Traitement Cicatrices",
    description: "Réparation et atténuation des cicatrices grâce au plasma froid pour retrouver une peau lisse et uniforme.",
    results: "Cicatrices visiblement atténuées, texture de peau améliorée, uniformité retrouvée.",
    price: "À partir de 180€",
    duration: "45 min",
    benefits: [
      "Cicatrices atténuées",
      "Texture améliorée",
      "Peau uniforme"
    ],
    image: "https://www.medespoir.ch/blog/wp-content/uploads/2022/10/cicatrices.png",
    rating: 4.6,
    icon: Zap,
    category: "Réparation"
  }
];

// Heures disponibles pour les rendez-vous
const availableHours = [
  '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'
];

// Composant Modal d'authentification
const AuthModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
             aria-label='bouton'
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield size={32} className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Connexion requise</h3>
              <p className="text-gray-600">
                Vous devez être connecté(e) afin d'effectuer une réservation. 
                Veuillez vous authentifier sur votre espace personnel.
              </p>
            </div>
            
            <div className="space-y-4">
              <button
                onClick={() => window.open('https://app.kriolaplasma.fr', '_blank')}
                className="w-full bg-gradient-to-r from-primary to-primary-dark text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Accéder à mon espace
              </button>
              
              <button
                onClick={onClose}
                className="w-full border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-500">
                Pas encore de compte ? 
                <button 
                  onClick={() => window.open('https://app.kriolaplasma.fr/register', '_blank')}
                  className="text-primary hover:underline ml-1"
                >
                  Créer un compte
                </button>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Reservation = () => {
  // État pour le modal d'authentification
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  
  // État pour suivre l'étape actuelle du processus de réservation
  const [currentStep, setCurrentStep] = useState<number>(1);
  
  // États pour suivre les sélections de l'utilisateur
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [reservationItems, setReservationItems] = useState<ReservationItemData[]>([]);
  
  // Fonction pour ouvrir le modal d'authentification
  const handleReservationClick = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setShowAuthModal(true);
  };
  
  // Générer les dates disponibles (14 jours à partir d'aujourd'hui)
  const generateAvailableDates = (): Array<{ date: Date; formatted: string }> => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Exclure les dimanches (0 = dimanche)
      if (date.getDay() !== 0) {
        dates.push({
          date: date,
          formatted: date.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long' })
        });
      }
    }
    
    return dates;
  };
  
  const availableDates = generateAvailableDates();
  
  // Fonction pour ajouter une réservation
  // const addReservation = (): void => {
  //   if (selectedService && selectedDate && selectedTime) {
  //     const newReservation: ReservationItemData = {
  //       serviceId: selectedService.id,
  //       serviceName: selectedService.title,
  //       price: selectedService.price,
  //       date: selectedDate,
  //       time: selectedTime,
  //       duration: selectedService.duration,
  //       image: selectedService.image
  //     };
      
  //     setReservationItems([...reservationItems, newReservation]);
      
  //     // Réinitialiser les sélections pour permettre d'ajouter d'autres réservations
  //     setSelectedService(null);
  //     setSelectedDate('');
  //     setSelectedTime('');
  //     setCurrentStep(1);
  //   }
  // };
  
  // Fonction pour formater la date en français
  const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-primary/10 pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-xl mb-8"
          >
            <Calendar size={16} className="text-primary" />
            <span className="text-sm font-medium bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
              Réservation en ligne
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Votre Rendez-vous
            </span>
            <span className="block mt-2 bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
              en Quelques Clics
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Réservez votre soin en toute simplicité. Notre équipe d'experts vous accueillera pour une expérience sur-mesure.
          </motion.p>

          {/* Étapes de réservation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex justify-center items-center space-x-4 mt-10"
          >
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    currentStep >= step ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {step < 4 ? step : <Check size={18} />}
                </div>
                {step < 4 && (
                  <div className="ml-2 mr-2">
                    <ChevronRight size={16} className="text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex justify-center items-center space-x-8 mt-2 text-sm text-gray-600"
          >
            <span className={currentStep >= 1 ? 'text-primary font-medium' : ''}>Traitement</span>
            <span className={currentStep >= 2 ? 'text-primary font-medium' : ''}>Date</span>
            <span className={currentStep >= 3 ? 'text-primary font-medium' : ''}>Heure</span>
            <span className={currentStep >= 4 ? 'text-primary font-medium' : ''}>Récapitulatif</span>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex justify-center gap-8 mt-8 mb-8"
          >
            {[
              { icon: Star, text: "4.9/5 - 150+ avis" },
              { icon: Shield, text: "Paiement sécurisé" },
              { icon: Award, text: "Expert certifié" }
            ].map((badge, index) => (
              <div key={index} className="flex items-center gap-2 text-gray-600">
                <badge.icon size={20} className="text-primary" />
                <span className="text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Contenu principal - Étapes de réservation */}
        <div className="max-w-6xl mx-auto">
          {/* Étape 1: Sélection du traitement */}
          {currentStep === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-8 mb-8"
            >
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Calendar size={24} className="text-primary" />
                Choisissez votre traitement
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service) => (
                  <div
                    key={service.id}
                    onClick={() => setSelectedService(service)}
                    className={`group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer ${
                      selectedService?.id === service.id
                        ? 'ring-4 ring-primary ring-opacity-50'
                        : 'hover:scale-[1.02]'
                    }`}
                  >
                    {/* Image avec overlay et badge de prix */}
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-70"></div>
                      
                      {/* Badge de prix */}
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary font-bold px-4 py-2 rounded-full shadow-md">
                        {service.price}
                      </div>
                      
                      {/* Badge de durée */}
                      <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-sm shadow-md">
                        <Clock size={14} className="text-primary" />
                        <span>{service.duration}</span>
                      </div>
                      
                      {/* Indicateur de sélection */}
                      {selectedService?.id === service.id && (
                        <div className="absolute top-4 left-4 bg-primary text-white p-2 rounded-full shadow-lg">
                          <Check size={16} />
                        </div>
                      )}
                    </div>
                    
                    {/* Contenu texte */}
                    <div className="p-6 bg-white">
                      <h3 className="text-xl font-bold mb-3 text-gray-800">{service.title}</h3>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      
                      {/* Bouton de sélection */}
                      <button 
                        className={`w-full py-3 rounded-lg font-medium transition-all duration-300 shadow-md ${
                          selectedService?.id === service.id
                            ? 'bg-gradient-to-r from-primary to-primary-dark text-white transform scale-105'
                            : 'bg-gradient-to-r from-primary/10 to-primary/20 text-primary hover:from-primary/20 hover:to-primary/30 hover:shadow-lg'
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleReservationClick(e);
                        }}
                      >
                        {selectedService?.id === service.id ? (
                          <span className="flex items-center justify-center gap-2">
                            <Check size={16} /> Sélectionné
                          </span>
                        ) : (
                          'Réserver ce soin'
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 flex justify-end">
                <button
                  onClick={handleReservationClick}
                  disabled={!selectedService}
                  className={`px-6 py-3 rounded-lg font-medium ${
                    selectedService
                      ? 'bg-primary text-white hover:bg-primary-dark'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  } transition-colors`}
                >
                  Continuer
                </button>
              </div>
            </motion.div>
          )}
          
          {/* Étape 2: Sélection de la date */}
          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-8 mb-8"
            >
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Calendar size={24} className="text-primary" />
                Choisissez une date
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {availableDates.map((dateObj, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedDate(dateObj.formatted)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                      selectedDate === dateObj.formatted
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    <p className="font-medium text-center">{dateObj.formatted}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 flex justify-between">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-6 py-3 rounded-lg font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Retour
                </button>
                <button
                  onClick={handleReservationClick}
                  disabled={!selectedDate}
                  className={`px-6 py-3 rounded-lg font-medium ${
                    selectedDate
                      ? 'bg-primary text-white hover:bg-primary-dark'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  } transition-colors`}
                >
                  Continuer
                </button>
              </div>
            </motion.div>
          )}
          
          {/* Étape 3: Sélection de l'heure */}
          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-8 mb-8"
            >
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Clock size={24} className="text-primary" />
                Choisissez une heure
              </h2>
              
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {availableHours.map((hour, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedTime(hour)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                      selectedTime === hour
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-primary/50'
                    }`}
                  >
                    <p className="font-medium text-center">{hour}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 flex justify-between">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="px-6 py-3 rounded-lg font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Retour
                </button>
                <button
                  onClick={handleReservationClick}
                  disabled={!selectedTime}
                  className={`px-6 py-3 rounded-lg font-medium ${
                    selectedTime
                      ? 'bg-primary text-white hover:bg-primary-dark'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  } transition-colors`}
                >
                  Continuer
                </button>
              </div>
            </motion.div>
          )}
          
          {/* Étape 4: Récapitulatif et paiement */}
          {currentStep === 4 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-8 mb-8"
            >
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <ShoppingBag size={24} className="text-primary" />
                Récapitulatif de votre réservation
              </h2>
              
              {reservationItems.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">Vous n'avez pas encore sélectionné de rendez-vous.</p>
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="mt-4 px-6 py-3 rounded-lg font-medium bg-primary text-white hover:bg-primary-dark transition-colors"
                  >
                    Réserver un rendez-vous
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-6">
                    {reservationItems.map((item, index) => (
                      <div key={index} className="flex gap-4 p-4 border rounded-xl">
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.serviceName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="font-medium">{item.serviceName}</h3>
                          <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                            <Calendar size={14} className="text-primary" />
                            <span>{formatDate(item.date)}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                            <Clock size={14} className="text-primary" />
                            <span>{item.time} ({item.duration})</span>
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-end justify-between">
                          <span className="font-bold text-primary">{item.price}</span>
                          <button
                            onClick={() => {
                              setReservationItems(reservationItems.filter((_, i) => i !== index));
                            }}
                            className="text-red-500 hover:text-red-700 transition-colors"
                          >
                            Supprimer
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 flex justify-between">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="px-6 py-3 rounded-lg font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Ajouter un autre rendez-vous
                    </button>
                    <button
                      onClick={handleReservationClick}
                      className="px-6 py-3 rounded-lg font-medium bg-primary text-white hover:bg-primary-dark transition-colors"
                    >
                      Procéder au paiement
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </div>

        {/* Section d'informations complémentaires */}
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="bg-white p-6 rounded-2xl shadow-lg"
          >
            <Clock size={24} className="text-primary mb-4" />
            <h3 className="text-lg font-semibold mb-2">Horaires d'ouverture</h3>
            <p className="text-gray-600">
              Lun-Ven: 9h-19h<br />
              Sam: 10h-18h<br />
              Dim: Fermé
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="bg-white p-6 rounded-2xl shadow-lg"
          >
            <Phone size={24} className="text-primary mb-4" />
            <h3 className="text-lg font-semibold mb-2">Contact direct</h3>
            <p className="text-gray-600">
              Tél: 01 23 45 67 89<br />
              Email: contact@kriola-plasma.com
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="bg-white p-6 rounded-2xl shadow-lg"
          >
            <Shield size={24} className="text-primary mb-4" />
            <h3 className="text-lg font-semibold mb-2">Politique d'annulation</h3>
            <p className="text-gray-600">
              Annulation gratuite jusqu'à 24h avant le rendez-vous
            </p>
            <Link 
              to="/cgu" 
              className="text-primary hover:underline mt-2 inline-block"
            >
              Voir les conditions générales
            </Link>
          </motion.div>
        </div>
      </div>
      
      {/* Modal d'authentification */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
};

export default Reservation;