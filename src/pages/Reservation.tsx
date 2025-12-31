import { useState,FC, SVGProps} from 'react';
import { Calendar, Clock, Star, Shield, Award, Phone, ChevronRight, Check, ShoppingBag, Zap, Sun, Brain, Scissors, X, MousePointerClick, Eye } from 'lucide-react';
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
    title: "Plasma froid russe Combo",
    description: "Traitement haute technologie par plasma froid ciblant le visage ou le corps avec personnalisation avancée.",
    results: "Peau régénérée, texture améliorée, zones traitées visiblement corrigées.",
    price: "400€ visage / 600€ corps",
    duration: "Selon protocole",
    benefits: [
      "Traitement multi-zones",
      "Résultats progressifs et durables",
      "Personnalisation possible"
    ],
    image: "https://store.epotam.com/img/cms/Protocolos/Plasma-froid/protocole-plasma-froid_1.jpg",
    rating: 5.0,
    icon: Zap,
    category: "Technologie"
  },
  {
    id: 2,
    title: "HydraFlash",
    description: "Nettoyage doux du visage pour adultes avec double nettoyage, gommage, hydratation et modelage relaxant.",
    results: "Peau nette, douce, fraîche et hydratée.",
    price: "50€",
    duration: "30 min",
    benefits: [
      "Nettoyage doux",
      "Hydratation immédiate",
      "Moment détente express"
    ],
    image: "https://www.bainsdecluny.fr/wp-content/uploads/2024/09/Design-sans-titre-1.png",
    rating: 4.7,
    icon: Sun,
    category: "Adulte"
  },
  {
    id: 3,
    title: "Hydrakids",
    description: "Nettoyage doux du visage pour enfants dès 6 ans avec produits ultra-doux.",
    results: "Peau protégée, hydratée et apaisée en toute sécurité.",
    price: "30€",
    duration: "30 min",
    benefits: [
      "Spécial enfants",
      "Produits adaptés",
      "Sécurité garantie"
    ],
    image: "https://www.novakid.fr/blog/wp-content/uploads/2023/05/342970862_2062060560651766_3594670216634424754_n.jpg",
    rating: 4.8,
    icon: Shield,
    category: "Enfants"
  },
  {
    id: 4,
    title: "Hydrapure Skin",
    description: "Soin inspiré de l'hydrafacial pour nettoyer, exfolier, hydrater et restaurer la barrière cutanée.",
    results: "Peau intensément hydratée, éclat retrouvée, grain de peau affiné.",
    price: "100€",
    duration: "50 min",
    benefits: [
      "Hydratation intense",
      "Barrière cutanée restaurée",
      "Résultats immédiats"
    ],
    image: "https://alfa-laser.com/wp-content/uploads/2020/03/mesotherapie-sans-aiguille-1000x625.jpg",
    rating: 4.9,
    icon: Shield,
    category: "Hydratation"
  },
  {
    id: 5,
    title: "HydraYoung Skin",
    description: "Soin hydratant anti-âge combinant stimulation cellulaire et régénération cutanée.",
    results: "Peau rajeunie, rides lissées, fermeté retrouvée.",
    price: "À partir de 130€",
    duration: "80 min",
    benefits: [
      "Effet anti-âge",
      "Stimulation du collagène",
      "Éclat jeunesse"
    ],
    image: "https://thumbs.dreamstime.com/b/face-skincare-beauty-black-woman-using-serum-antiaging-her-skin-studio-orange-background-face-skincare-259251102.jpg",
    rating: 5.0,
    icon: Clock,
    category: "Anti-âge"
  },
  {
    id: 6,
    title: "SOS Acné",
    description: "Traitement ciblé des problématiques acnéiques, visage ou corps, selon le degré d'inflammation.",
    results: "Inflammations réduites, peau assainie, amélioration visible.",
    price: "À partir de 150€",
    duration: "Selon zone",
    benefits: [
      "Traitement ciblé",
      "Réduction des inflammations",
      "Résultats progressifs"
    ],
    image: "https://www.lm-natura.com/wp-content/uploads/2023/09/Acne-severe-cover-660x402.jpg",
    rating: 4.9,
    icon: Shield,
    category: "Problématique"
  },
  {
    id: 7,
    title: "Suis-moi du Regard",
    description: "Traitement du contour des yeux, paupières ou cernes pour un regard reposé et lumineux.",
    results: "Regard défatigué, zones lissées et revitalisées.",
    price: "300€",
    duration: "40 min",
    benefits: [
      "Contour yeux sublimé",
      "Effet visible",
      "Traitement ciblé"
    ],
    image: "https://chirurgieesthetiquelavocat.com/images/questions-frequentes/lifting-paupieres-bordeaux.jpg",
    rating: 5.0,
    icon: Eye,
    category: "Regard"
  },
  {
    id: 8,
    title: "Beau Sourire",
    description: "Traitement ciblé des rides du sourire et zones péri-buccales.",
    results: "Sourire adouci, traits détendus.",
    price: "200€ / zone",
    duration: "40 min",
    benefits: [
      "Rides atténuées",
      "Zone ciblée",
      "Résultat naturel"
    ],
    image: "https://png.pngtree.com/thumb_back/fh260/background/20230612/pngtree-woman-who-laughs-is-smiling-image_2930565.jpg",
    rating: 4.8,
    icon: Scissors,
    category: "Ciblé"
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
                    className={`group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer relative ${
                      selectedService?.id === service.id
                        ? 'ring-4 ring-primary ring-opacity-50'
                        : 'hover:scale-[1.02]'
                    }`}
                  >
                    {/* Image avec overlay et badge de prix */}
                    <div className="relative h-56 overflow-hidden" onClick={() => setSelectedService(service)}>
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-70"></div>
                      
                      {/* Indicateur cliquable au survol */}
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 bg-white rounded-full p-3 shadow-2xl">
                          <MousePointerClick size={28} className="text-primary" />
                        </div>
                      </div>
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 mt-12">
                        <span className="bg-white text-primary px-4 py-2 rounded-full font-semibold text-sm shadow-lg whitespace-nowrap">
                          Sélectionner
                        </span>
                      </div>
                      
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