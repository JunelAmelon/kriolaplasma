import { useState, useEffect, FC, SVGProps } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import { 
  Zap, 
  Scissors, 
  Eye,
  Sun, 
  Star, 
  ArrowRight,
  Shield,
  Award,
  Clock,
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  MousePointerClick
} from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';

interface Service {
  id: number;
  slug: string;
  title: string;
  description: string;
  results: string;
  price: string;
  duration: string;
  benefits: string[];
  image: string;
  rating: number;
  icon: FC<SVGProps<SVGSVGElement>>;
  category: string;
}

const allServices: Service[] = [
  {
    id: 1,
    slug: "plasma-froid-russe-combo",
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
    slug: "hydraflash",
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
    slug: "hydrakids",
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
    slug: "hydrapure-skin",
    title: "Hydrapure Skin",
    description: "Soin inspiré de l’hydrafacial pour nettoyer, exfolier, hydrater et restaurer la barrière cutanée.",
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
    slug: "hydrayoung-skin",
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
    slug: "sos-acne",
    title: "SOS Acné",
    description: "Traitement ciblé des problématiques acnéiques, visage ou corps, selon le degré d’inflammation.",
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
    slug: "suis-moi-du-regard",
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
    slug: "beau-sourire",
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

// Services pour le slider (top 6)
const featuredServices = allServices.slice(0, 6);

const Services = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const SERVICES_PER_PAGE = 3;

  // Filtrer les services selon la recherche
  const filteredServices = allServices.filter(service =>
    service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const getCurrentPageServices = () => {
    const startIndex = (currentPage - 1) * SERVICES_PER_PAGE;
    const endIndex = startIndex + SERVICES_PER_PAGE;
    return filteredServices.slice(startIndex, endIndex);
  };

  const getTotalPages = () => {
    return Math.ceil(filteredServices.length / SERVICES_PER_PAGE);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    document.getElementById('services-section')?.scrollIntoView({ 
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

  // Réinitialiser la page quand on change la recherche
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const clearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary/5">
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
            ✨ Soins Premium
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="hidden md:block absolute bottom-4 left-4 md:bottom-8 md:left-8 bg-white/80 backdrop-blur-sm px-2 py-1 md:px-4 md:py-2 rounded-full border border-primary/10 text-xs md:text-sm font-medium text-primary"
          >
            🌿 Plasma Froid
          </motion.div>
          
          <div className="relative z-10 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6"
            >
              <span className="bg-gradient-to-r from-primary via-primary to-primary-dark bg-clip-text text-transparent">
                Des Soins Innovants
              </span>
              <br />
              <span className="text-gray-800">pour Votre Bien-être</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 md:px-0"
            >
              Découvrez notre gamme complète de soins par plasma froid, conçus pour répondre à vos besoins spécifiques avec des résultats exceptionnels
            </motion.p>
          </div>
        </motion.div>

        {/* Services Slider - Top 6 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-2xl font-bold mb-8 text-center">Nos <span className="text-primary">soins phares</span></h2>
          
          <Swiper
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={1}
            spaceBetween={32}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2.5,
            }}
            modules={[Autoplay, EffectCoverflow]}
            breakpoints={{
              640: {
                slidesPerView: 1.4,
              },
              768: {
                slidesPerView: 2.2,
              },
              1024: {
                slidesPerView: 2.8,
              },
              1280: {
                slidesPerView: 3.2,
              },
            }}
            className="py-10"
          >
            {featuredServices.map((service, index) => (
              <SwiperSlide key={index}>
                <Link to={`/services/${service.slug}`} className="block group relative">
                  <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                    <div className="relative h-64">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 bg-white rounded-full p-4 shadow-2xl">
                          <MousePointerClick size={32} className="text-primary" />
                        </div>
                      </div>
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 mt-16">
                        <MousePointerClick size={32} className="text-primary" />
                      </div>
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                        <Star size={14} className="text-primary fill-primary" />
                        <span className="text-sm font-medium">{service.rating}</span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center gap-2 text-white mb-2">
                          <service.icon className="text-primary w-5 h-5" />
                          <h3 className="text-xl font-semibold">{service.title}</h3>
                        </div>
                        <p className="text-white/80 text-sm">{service.description}</p>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-primary font-semibold">{service.price}</span>
                        <span className="text-gray-600 text-sm">{service.duration}</span>
                      </div>
                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-3">
                          <strong>Résultats :</strong> {service.results}
                        </p>
                      </div>
                      <ul className="space-y-2 mb-4">
                        {service.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-600">
                            <Sun size={16} className="text-primary" />
                            <span className="text-sm">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          window.location.href = '/reservation';
                        }}
                        className="w-full mt-6 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 group"
                      >
                        Réserver
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Section Tous nos soins avec recherche et pagination */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mb-16"
          id="services-section"
        >
          <h2 className="text-2xl font-bold mb-8 text-center">Tous nos <span className="text-primary">soins disponibles</span></h2>
          
          {/* Barre de recherche */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={20} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Rechercher un soin..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  <X size={20} className="text-gray-400 hover:text-gray-600 transition-colors" />
                </button>
              )}
            </div>
          </div>

          {/* Compteur de résultats */}
          <div className="text-center mb-6">
            <p className="text-gray-600">
              {filteredServices.length} soin{filteredServices.length > 1 ? 's' : ''} trouvé{filteredServices.length > 1 ? 's' : ''}
              {searchTerm && (
                <span className="ml-2 text-primary font-medium">
                  pour "{searchTerm}"
                </span>
              )}
            </p>
          </div>

          {/* Grid des services avec pagination */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[600px]">
            {getCurrentPageServices().map((service) => (
              <Link 
                key={service.id}
                to={`/services/${service.slug}`}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block group relative"
              >
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 bg-white rounded-full p-3 shadow-2xl">
                      <MousePointerClick size={28} className="text-primary" />
                    </div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 mt-12">
                    <MousePointerClick size={28} className="text-primary" />
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                    <Star size={14} className="text-primary fill-primary" />
                    <span className="text-sm font-medium">{service.rating}</span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                      {service.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-bold text-white mb-1">{service.title}</h3>
                    <div className="flex items-center gap-4 text-white/80 text-sm">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {service.duration}
                      </span>
                      <span className="font-semibold">{service.price}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-3 text-sm leading-relaxed">{service.description}</p>
                  
                  <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm text-green-800">
                      <strong className="text-green-900">Résultats :</strong> {service.results}
                    </p>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2 text-sm">Bénéfices :</h4>
                    <ul className="space-y-1">
                      {service.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-600">
                          <Sun size={14} className="text-primary" />
                          <span className="text-xs">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.href = '/reservation';
                    }}
                    className="w-full bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 group"
                  >
                    Réserver ce soin
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </Link>
            ))}
          </div>

          {/* Message si aucun résultat */}
          {filteredServices.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <Search size={32} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Aucun soin trouvé
              </h3>
              <p className="text-gray-600 mb-4">
                Aucun soin ne correspond à votre recherche "{searchTerm}".
              </p>
              <button
                onClick={clearSearch}
                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors"
              >
                Effacer la recherche
              </button>
            </div>
          )}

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
        </motion.div>

        {/* Offres spéciales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold mb-8 text-center">Nos <span className="text-primary">offres spéciales</span></h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Soirée entre amis */}
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6 border border-pink-200">
              <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mb-4 mx-auto">
                <Award size={32} className="text-pink-600" />
              </div>
              <h3 className="text-xl font-bold text-center mb-4 text-pink-800">Soirée Entre Amis</h3>
              <p className="text-pink-700 text-center mb-6">
                Organisez une soirée beauté entre amies avec nos soins découverte dans une ambiance conviviale.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-pink-700">
                  <Sun size={16} className="text-pink-600" />
                  <span className="text-sm">Groupe de 3-6 personnes</span>
                </li>
                <li className="flex items-center gap-2 text-pink-700">
                  <Sun size={16} className="text-pink-600" />
                  <span className="text-sm">Ambiance festive</span>
                </li>
                <li className="flex items-center gap-2 text-pink-700">
                  <Sun size={16} className="text-pink-600" />
                  <span className="text-sm">Tarif de groupe avantageux</span>
                </li>
              </ul>
              <Link 
                to="/contact" 
                className="w-full bg-pink-600 text-white py-3 rounded-xl font-semibold hover:bg-pink-700 transition-colors flex items-center justify-center gap-2"
              >
                Organiser une soirée
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Pack Découverte */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4 mx-auto">
                <Star size={32} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-center mb-4 text-blue-800">Pack Découverte</h3>
              <p className="text-blue-700 text-center mb-6">
                Découvrez nos soins avec ce pack spécialement conçu pour les nouveaux clients.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-blue-700">
                  <Sun size={16} className="text-blue-600" />
                  <span className="text-sm">Prix découverte avantageux</span>
                </li>
                <li className="flex items-center gap-2 text-blue-700">
                  <Sun size={16} className="text-blue-600" />
                  <span className="text-sm">Consultation incluse</span>
                </li>
                <li className="flex items-center gap-2 text-blue-700">
                  <Sun size={16} className="text-blue-600" />
                  <span className="text-sm">Conseils personnalisés</span>
                </li>
              </ul>
              <Link 
                to="/contact" 
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                Découvrir l'offre
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Coffrets Cadeaux */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200">
              <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mb-4 mx-auto">
                <Award size={32} className="text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-center mb-4 text-amber-800">Coffrets Cadeaux</h3>
              <p className="text-amber-700 text-center mb-6">
                Offrez le bien-être avec nos coffrets cadeaux personnalisables pour toutes les occasions.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-amber-700">
                  <Sun size={16} className="text-amber-600" />
                  <span className="text-sm">Coffrets personnalisables</span>
                </li>
                <li className="flex items-center gap-2 text-amber-700">
                  <Sun size={16} className="text-amber-600" />
                  <span className="text-sm">Validité 12 mois</span>
                </li>
                <li className="flex items-center gap-2 text-amber-700">
                  <Sun size={16} className="text-amber-600" />
                  <span className="text-sm">Emballage cadeau inclus</span>
                </li>
              </ul>
              <Link 
                to="/contact" 
                className="w-full bg-amber-600 text-white py-3 rounded-xl font-semibold hover:bg-amber-700 transition-colors flex items-center justify-center gap-2"
              >
                Créer un coffret
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </motion.div>



        {/* CTA Section vers Contact */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="relative bg-gradient-to-br from-primary/10 via-white to-primary/5 rounded-3xl p-12 mb-16 overflow-hidden text-center"
        >
          {/* Éléments décoratifs */}
          <div className="absolute top-6 left-6 w-16 h-16 bg-primary/10 rounded-full animate-pulse" />
          <div className="absolute bottom-6 right-6 w-12 h-12 bg-primary/5 rounded-full animate-bounce" />
          
          <div className="relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            >
              <span className="bg-gradient-to-r from-primary via-primary to-primary-dark bg-clip-text text-transparent">
                Prêt à transformer
              </span>
              <br />
              <span className="text-gray-800">votre beauté ?</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto mb-8"
            >
              Contactez-nous dès maintenant pour une consultation personnalisée et découvrez le soin qui vous convient parfaitement
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link 
                to="/contact" 
                className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2 group shadow-lg hover:shadow-xl"
              >
                Nous Contacter
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <div className="flex items-center gap-2 text-gray-600">
                <Shield size={20} className="text-primary" />
                <span className="text-sm font-medium">Consultation gratuite</span>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default Services;