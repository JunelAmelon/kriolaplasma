import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronRight, Star, ArrowRight, Award, Scissors, Eye, Clock, Heart, Shield, ShoppingBag, Sparkles, Zap, Sun, Check, Smartphone, MousePointerClick, X, Monitor, Tablet} from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Cart from '../components/Cart';
import { useCartStore } from '../store/cartStore';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, EffectFade } from 'swiper/modules';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Styles personnalisés pour l'animation de zoom lent
import '../styles/hero-animations.css';

// const services = [
//   {
//     id: 1,
//     title: "Plasma Combo",
//     description: "Traitement premium combinant plusieurs techniques de plasma froid pour un résultat optimal sur l'ensemble du visage.",
//     results: "Peau visiblement rajeunie, rides atténuées, teint unifié et éclat retrouvé en une seule séance.",
//     price: "Sur devis",
//     duration: "90 min",
//     benefits: [
//       "Traitement complet multi-zones",
//       "Résultats immédiats visibles",
//       "Protocole personnalisé"
//     ],
//     image: "https://store.epotam.com/img/cms/Protocolos/Plasma-froid/protocole-plasma-froid_1.jpg",
//     rating: 5.0,
//     icon: Zap,
//     category: "Premium"
//   },
//   {
//     id: 2,
//     title: "Nettoyage Complet de la Peau",
//     description: "Purification profonde de la peau éliminant impuretés, points noirs et cellules mortes pour une peau parfaitement nette.",
//     results: "Peau purifiée, pores resserrés, teint lumineux et texture lisse au toucher.",
//     price: "À partir de 180€",
//     duration: "60 min",
//     benefits: [
//       "Extraction des impuretés",
//       "Pores visiblement resserrés",
//       "Éclat immédiat"
//     ],
//     image: "https://www.yonko-spa.fr/data/imgProduit/1600x1600/34548-001.jpg",
//     rating: 4.8,
//     icon: Shield,
//     category: "Nettoyage"
//   },
//   {
//     id: 3,
//     title: "Peeling aux Algues",
//     description: "Exfoliation naturelle douce utilisant les propriétés régénérantes des algues marines pour renouveler l'épiderme.",
//     results: "Peau renouvelée, texture affinée, taches atténuées et hydratation optimale.",
//     price: "À partir de 150€",
//     duration: "45 min",
//     benefits: [
//       "Exfoliation 100% naturelle",
//       "Renouvellement cellulaire",
//       "Hydratation marine"
//     ],
//     image: "https://static.wixstatic.com/media/11062b_ee4c6f7007fb49b5ab00657a5be9471a~mv2.jpg/v1/fill/w_640,h_458,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/11062b_ee4c6f7007fb49b5ab00657a5be9471a~mv2.jpg",
//     rating: 4.7,
//     icon: Sun,
//     category: "Peeling"
//   },
//   {
//     id: 4,
//     title: "Head Spa",
//     description: "Techniques japonaises et coréennes de relaxation du cuir chevelu combinant massage, soins et détente profonde.",
//     results: "Cuir chevelu détendu, circulation stimulée, cheveux fortifiés et stress évacué.",
//     price: "À partir de 120€",
//     duration: "50 min",
//     benefits: [
//       "Relaxation profonde garantie",
//       "Stimulation de la pousse",
//       "Techniques ancestrales"
//     ],
//     image: "https://www.rpurmarseille.fr/public/img/big/IMG0422jpeg_679944b2e4c81.jpeg",
//     rating: 4.9,
//     icon: Brain,
//     category: "Bien-être"
//   },
//   {
//     id: 6,
//     title: "Hydraskin",
//     description: "Soin d'hydratation intensive utilisant des actifs de pointe pour restaurer la barrière cutanée.",
//     results: "Peau intensément hydratée, confort retrouvé, rides de déshydratation effacées.",
//     price: "À partir de 130€",
//     duration: "50 min",
//     benefits: [
//       "Hydratation 48h garantie",
//       "Barrière cutanée restaurée",
//       "Confort immédiat"
//     ],
//     image: "https://alfa-laser.com/wp-content/uploads/2020/03/mesotherapie-sans-aiguille-1000x625.jpg",
//     rating: 4.8,
//     icon: Shield,
//     category: "Hydratation"
//   },
//   {
//     id: 7,
//     title: "Hydrayoung Skin",
//     description: "Traitement anti-âge révolutionnaire combinant hydratation et stimulation cellulaire pour une peau plus jeune.",
//     results: "Peau visiblement rajeunie, fermeté retrouvée, rides lissées et éclat de jeunesse.",
//     price: "À partir de 170€",
//     duration: "65 min",
//     benefits: [
//       "Effet anti-âge immédiat",
//       "Stimulation du collagène",
//       "Fermeté restaurée"
//     ],
//     image: "https://thumbs.dreamstime.com/b/face-skincare-beauty-black-woman-using-serum-antiaging-her-skin-studio-orange-background-face-skincare-259251102.jpg",
//     rating: 4.9,
//     icon: Clock,
//     category: "Anti-âge"
//   }
// ];

const services = [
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


const products = [
  {
    id: 1,
    name: "Crème corporelle hydratante",
    price: "27€", // PPC
    rating: 4.9,
    image: "/images/produit/produit1.png",
    description: "Hydrate intensément la peau grâce à l’huile de Muña pure de la Sierra."
  },
  {
    id: 2,
    name: "Gommage corporel exfoliant",
    price: "25,40€", // PPC Savon exfoliant
    rating: 4.8,
    image: "/images/produit/produit2.png",
    description: "Exfolie en douceur tout en nourrissant grâce à l’huile naturelle d’Uñasha précieuse."
  },
  {
    id: 3,
    name: "Crème hydratante (peaux normales à grasses)",
    price: "25€", // PPC Crème Hydratante Peau Mixte
    rating: 4.7,
    image: "/images/produit/produit3.png",
    description: "Hydrate et régule le sébum avec l’huile de Muña de haute qualité."
  },
  {
    id: 4,
    name: "Crème hydratante",
    price: "25€", // PPC Crème d'ungurahui Peau sensible
    rating: 4.6,
    image: "/images/produit/produit4.png",
    description: "Nourrit profondément la peau grâce aux bienfaits de l’ungurahui de la forêt péruvienne."
  }
];


const Home = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showComingSoonModal, setShowComingSoonModal] = useState(false);
  const { getTotalItems } = useCartStore();
  
  return (
    <>

      {/* Hero Section */}
{/* Hero Section */}
<section className="relative min-h-screen flex items-center overflow-hidden bg-gray-900">
  {/* Carrousel d'images en arrière-plan */}
  <div className="absolute inset-0 z-0">
    <Swiper
      modules={[Autoplay, EffectFade]}
      effect={'fade'}
      slidesPerView={1}
      loop={true}
      speed={1500}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      pagination={{
        el: '.hero-pagination',
        clickable: true,
        renderBullet: (_, className) => `<span class="${className}"></span>`,
      }}
      className="h-full w-full"
    >
      {[
        {
          src: "https://static.wixstatic.com/media/92d7f4_ae2fd4669f3947a28ec1b95b8680878f~mv2.jpg/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/92d7f4_ae2fd4669f3947a28ec1b95b8680878f~mv2.jpg",
          alt: "Traitement de beauté par micro-needling"
        },
        {
          src: "https://static.wixstatic.com/media/115b2b_25894215ae1442f0b72c5634f209a577~mv2.jpg/v1/fill/w_1732,h_1162,al_c/115b2b_25894215ae1442f0b72c5634f209a577~mv2.jpg",
          alt: "Traitement contre la perte de cheveux"
        },
        {
          src: "https://www.supersmart.com/data/images/blog/femme-vieillissement-peau.jpg",
          alt: "Plasma froid russe pour ralentir le vieillissement"
        }
      ].map((slide, i) => (
        <SwiperSlide key={i} className="h-full w-full">
          <div className="relative w-full h-full aspect-[16/9]">
            <img
              src={slide.src}
              alt={slide.alt}
              className="
                w-full h-full
        object-cover
        object-center
                transition-transform duration-10000 animate-slow-zoom
              "
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>

    {/* Pagination personnalisée */}
    <div className="hero-pagination absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2"></div>

    {/* Overlay décoratif */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30 z-10"></div>
  </div>

  {/* Contenu principal */}
  <div className="relative z-10 container mx-auto px-4 sm:px-6 py-16 sm:py-24">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center max-w-7xl mx-auto">
      
      {/* Colonne texte */}
      <div className="max-w-2xl space-y-6 sm:space-y-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-px bg-primary"></div>
          <span className="text-xs sm:text-sm font-medium text-primary/90 tracking-widest">
            TECHNOLOGIE BREVETÉE
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold text-white leading-snug sm:leading-tight">
          <span className="block">Plasma froid russe :</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
            la solution ultime
          </span>
        </h1>

        <div className="text-base sm:text-lg text-gray-300 leading-relaxed text-left sm:text-justify space-y-2 sm:space-y-3">
  <p>Votre peau ? Vos cheveux ? Votre silhouette ?</p>
  <p className="font-semibold text-white">Méritent mieux qu'une opération !</p>
  <p>
    Découvrez la puissance régénérante du <strong className="text-[#ee8d0e]">plasma</strong>.
  </p>
  <p>
    Sans chirurgie, sans contraintes, notre technologie révolutionnaire vous offre des résultats incomparables.
  </p>
</div>


        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Link
            to="/reservation"
            className="px-6 py-3 sm:px-8 sm:py-4 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:scale-[1.02]"
          >
            Consultation gratuite
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            to="/services"
            className="px-6 py-3 sm:px-8 sm:py-4 bg-transparent text-white font-medium rounded-lg border-2 border-white/20 hover:border-white/40 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
          >
            Nos services
          </Link>
        </div>
      </div>
      
{/* Colonne témoignages animés */}
<div className="relative h-[250px] w-full">
  {/* Élément décoratif */}
  <div className="absolute -right-20 top-1/2 transform -translate-y-1/2 w-64 h-64 rounded-full bg-primary/10 blur-3xl"></div>

  {/* Conteneur des témoignages */}
  <div className="relative h-full w-full max-w-xs mx-auto lg:ml-auto">
    {/* Témoignages avec animation fade in/out */}
    {[
      {
        id: 1,
        name: "Claire Fontaine",
        avatar: "https://img.freepik.com/photos-premium/portrait-belle-femme-brune-gros-plan_484921-15436.jpg?semt=ais_hybrid&w=740&q=80",
        role: "Client visage",
        quote: "Après 3 séances, ma peau est éclatante et ferme. Incroyable transformation !",
        rating: 5
      },
      {
        id: 2,
        name: "Julien Moreau",
        avatar: "https://img.freepik.com/photos-premium/portrait-beau-jeune-homme_53876-38137.jpg?semt=ais_hybrid&w=740&q=80",
        role: "Client cheveux",
        quote: "Mes cheveux sont plus épais et brillants. Je recommande vivement !",
        rating: 5
      },
      {
        id: 3,
        name: "Élise Dupont",
        avatar: "https://img.freepik.com/photos-premium/concept-portrait-femme-joyeuse-studio_53876-79555.jpg?semt=ais_hybrid&w=740&q=80",
        role: "Client corps",
        quote: "Ma silhouette a été redessinée naturellement. Je me sens rajeunie !",
        rating: 4
      },
      {
        id: 4,
        name: "Nicolas Bernard",
        avatar: "https://img.freepik.com/photos-premium/image-verticale-homme-afro-americain-dans-jardin-mode-vie-passer-du-temps-maison-au-jardin_13339-309951.jpg?semt=ais_hybrid&w=740&q=80",
        role: "Client visage & corps",
        quote: "À 42 ans, je n’avais jamais osé ces soins. Résultats bluffants !",
        rating: 5
      }
    ].map((testimonial, index) => (
      <motion.div
        key={testimonial.id}
        className="absolute inset-0 bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl py-4 px-4 flex flex-col justify-center"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: [0, 1, 1, 0], x: [100, 0, 0, -100] }}
        transition={{
          duration: 8,
          ease: "easeInOut",
          repeat: Infinity,
          repeatDelay: 16,
          times: [0, 0.1, 0.9, 1],
          delay: index * 8
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-10 h-10 rounded-full object-cover border-2 border-primary/20"
          />
          <div>
            <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
            <p className="text-sm text-primary">{testimonial.role}</p>
          </div>
        </div>

        <div className="flex mb-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
            />
          ))}
        </div>

        <p className="text-gray-600 italic mb-1 text-xs">"{testimonial.quote}"</p>

        <div className="flex justify-end">
          <Heart className="h-4 w-4 text-primary fill-primary/20" />
        </div>
      </motion.div>
    ))}
  </div>

  {/* Élément décoratif */}
  <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-64 h-64 rounded-full bg-primary/10 blur-3xl z-0"></div>
</div>

    </div>
  </div>

  {/* Élément décoratif */}
  <div className="absolute bottom-10 sm:bottom-20 left-1/2 -translate-x-1/2 w-48 sm:w-64 h-48 sm:h-64 rounded-full bg-primary/10 blur-3xl z-0"></div>
</section>




      {/* About Section */}
      <section className="py-16 bg-white">
  <div className="container mx-auto px-6">
    <div className="flex flex-col lg:flex-row gap-16 items-center">
      {/* Galerie d'images modernisée */}
      <div className="flex-1 grid grid-cols-2 gap-4">
        <div className="space-y-4">
          <div className="rounded-2xl overflow-hidden aspect-square">
            <img
              src="https://img.freepik.com/free-photo/african-girl-woman-couch-lady-beautician_1157-48226.jpg"
              alt="Notre équipe"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="rounded-2xl overflow-hidden aspect-[4/3]">
            <img
              src="/images/visuel-head-spa.jpg"
              alt="Nos équipements"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
        <div className="space-y-4 mt-12">
          <div className="rounded-2xl overflow-hidden aspect-[3/4]">
            <img
              src="https://img.freepik.com/free-photo/beautiful-girl-standing-studio-with-cream_1157-29014.jpg"
              alt="Nos soins"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="rounded-2xl overflow-hidden aspect-square relative">
            <img
              src="https://www.institutacorpsparfait.be/medias/actualites/2022/IMG-plasma-gun-benefique-peau.jpg"
              alt="Notre institut"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
            {/* Badge flottant moderne */}
            <div className="w-full flex justify-center mt-6 lg:mt-0">
  <div className="bg-white p-5 rounded-xl shadow-lg border border-gray-100 w-full max-w-xs">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-primary/10 rounded-lg">
        <Award className="w-5 h-5 text-primary" />
      </div>
      <div>
        <div className="text-sm font-medium">Centre Certifié</div>
        <div className="text-xs text-gray-500">Expert en Plasma</div>
      </div>
    </div>
  </div>
</div>
          </div>
        </div>
      </div>

      {/* Contenu texte */}
      <div className="flex-1 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-primary/10 rounded-full">
          <Award className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary">À PROPOS DE NOUS</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
        Kriola Plasma, l'étincelle  
        <span>  </span>
          <span className=" text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
          qui révèle votre beauté
          </span>
        </h2>

        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
        Chez Kriola Plasma, nous croyons que chaque corps mérite une seconde chance. Fondée sur l’expertise scientifique et la maîtrise du Plasma Froid Russe, notre mission est simple : offrir des solutions là où les autres échouent.
<br></br>
Nous ne vendons pas des promesses, nous créons des transformations visibles
        </p>

        {/* Statistiques modernes */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {[
            { number: "5+", label: "Ans d'expertise" },
            { number: "45+", label: "Clients satisfaits" },
            { number: "98%", label: "Satisfaction" },
            { number: "2", label: "Centres en France" }
          ].map((stat, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-100">
              <div className="text-2xl font-bold text-primary">{stat.number}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <ul className="space-y-3 mb-8">
          {[
            "Technologie certifiée CE",
            "Équipe d'experts diplômés",
            "Protocoles personnalisés",
            "Suivi post-traitement"
          ].map((item, index) => (
            <li key={index} className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="w-4 h-4 text-primary" />
              </div>
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>

        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition-colors duration-300"
        >
          Découvrir nos services
          <ChevronRight className="h-5 w-5" />
        </Link>
      </div>
    </div>
  </div>
</section>

      {/* Services Section */}
      <section className="py-16 bg-white">
  <div className="container mx-auto px-4">
    <div className="text-center mb-8">
      {/* Nouveau design pour le titre seulement */}
      <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 bg-primary/10 rounded-full border border-primary/20 mx-auto">
        <Sparkles className="h-5 w-5 text-primary" />
        <span className="text-sm font-medium text-primary uppercase tracking-wider">
          Nos services spécialisés
        </span>
      </div>
      
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
        <span className="block">Notre expertise,</span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
          votre transformation
        </span>
      </h2>
      
      <p className="text-gray-600 max-w-2xl mx-auto">
        Découvrez nos traitements innovants qui ont déjà transformé la vie de nombreux clients satisfaits.
      </p>
    </div>

    {/* Conservation exacte du système de cartes existant */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
    >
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
          slideShadows: false,
        }}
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
        modules={[Autoplay, EffectCoverflow]}
        className="py-10"
      >
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <SwiperSlide key={index}>
              <Link to="/services" className="block group">
                <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                  <div className="relative h-80 sm:h-96">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    {/* Indicateur cliquable au survol */}
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 bg-white rounded-full p-4 shadow-2xl">
                        <MousePointerClick size={32} className="text-primary" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                      <Star size={14} className="text-primary fill-primary" />
                      <span className="text-sm font-medium">{service.rating}</span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 text-white mb-2">
                        {Icon && <Icon size={20} className="text-primary" />}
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
                    <ul className="space-y-2">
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
          );
        })}
      </Swiper>
    </motion.div>
  </div>
</section>

      {/* Web App Section */}
      <section className="py-16 bg-white">
  <div className="container mx-auto px-6">
    <div className="flex flex-col lg:flex-row gap-16 items-center">
      {/* Partie texte - Gauche */}
      <div className="flex-1 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-primary/10 rounded-full border border-primary/20">
          <Smartphone className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary">APPLICATION MOBILE & WEB</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Votre programme de soins,
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
            accessible partout
          </span>
        </h2>

        <p className="text-lg text-gray-600 mb-8">
          Gérez vos rendez-vous, suivez votre progression et accédez à votre programme personnalisé depuis notre application mobile ou directement via votre navigateur.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <a
            href="https://app.kriolaplasma.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-4 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="5" width="18" height="14" rx="2"/>
              <path d="M8 17h8"/>
              <path d="M12 13v4"/>
            </svg>
            Accéder à la version web
          </a>
        </div>

        {/* Boutons stores */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setShowComingSoonModal(true)}
            className="flex-1 min-w-[160px]"
          >
            <div className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl p-3 transition-all duration-300 flex items-center gap-3 cursor-pointer">
              <div className="p-1 rounded-md bg-gray-100 group-hover:bg-gray-200 transition-colors">
  <img 
    src="https://cdn-icons-png.flaticon.com/512/732/732208.png" 
    alt="Google Play" 
    className="h-6 w-6"
  />
</div>
              <div className="text-left">
                <div className="text-xs text-gray-500">Disponible sur</div>
                <div className="font-semibold text-gray-900">Google Play</div>
              </div>
            </div>
          </button>
          <button
            onClick={() => setShowComingSoonModal(true)}
            className="flex-1 min-w-[160px]"
          >
            <div className="bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl p-3 transition-all duration-300 flex items-center gap-3 cursor-pointer">
              <div className="p-1 rounded-md bg-gray-100 group-hover:bg-gray-200 transition-colors">
  <img 
    src="https://cdn-icons-png.flaticon.com/512/179/179309.png" 
    alt="App Store" 
    className="h-6 w-6"
  />
</div>
              <div className="text-left">
                <div className="text-xs text-gray-500">Télécharger sur</div>
                <div className="font-semibold text-gray-900">App Store</div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Partie visuelle - Droite */}
      <div className="flex-1 relative w-full max-w-xl">
        {/* Nouvelle image webapp */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-sm">
          <img
            src="/images/webapp.png"
            alt="Application Web Kriola Plasma"
            className="w-full h-auto lg:w-[90%] lg:mx-auto"
          />
        </div>

        {/* Éléments décoratifs */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-primary/10 blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-primary/5 blur-3xl -z-10" />
      </div>
    </div>
  </div>
</section>

{/* Boutique Preview Section */}
<section className="py-20 bg-gradient-to-br from-white via-gray-50 to-primary/10">
  <div className="container mx-auto px-4">
    <div className="text-center mb-14">
      {/* Nouveau design pour le badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-primary/10 rounded-full border border-primary/20 mx-auto"
      >
        <ShoppingBag className="h-5 w-5 text-primary" />
        <span className="text-sm font-medium text-primary uppercase tracking-wider">
          Boutique exclusive
        </span>
      </motion.div>

      {/* Nouveau design pour le titre principal */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
      >
        <span className="block">Nos produits</span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
          professionnels
        </span>
      </motion.h2>

      {/* Sous-titre conservé avec légères améliorations */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-gray-600 max-w-xl mx-auto text-lg"
      >
        Sélection premium de soins experts pour sublimer votre routine beauté.
      </motion.p>
    </div>

    {/* Grille de produits avec composant réutilisable */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  </div>
</section>

      {/* Floating Cart Button */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-8 right-8 bg-primary hover:bg-primary-dark text-white p-4 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center z-10"
      >
        <ShoppingBag size={24} />
        {getTotalItems() > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
            {getTotalItems()}
          </span>
        )}
      </button>
      
      {/* Cart Modal */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      
      {/* Modal Bientôt disponible - Design sobre et moderne */}
      {showComingSoonModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowComingSoonModal(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Bouton fermer */}
            <button
              onClick={() => setShowComingSoonModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
            
            {/* Titre */}
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Applications mobiles
              <span className="block text-primary mt-1">Bientôt disponibles</span>
            </h3>
            
            {/* Message */}
            <p className="text-gray-600 mb-6 leading-relaxed">
              Nos applications mobiles iOS et Android sont actuellement en développement.
            </p>
            
            {/* Info version web */}
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg mt-0.5">
                  <Monitor size={20} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-2">La version web est déjà disponible !</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Accédez dès maintenant à votre espace personnel depuis :
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <div className="flex items-center gap-1.5 text-xs bg-white px-3 py-1.5 rounded-full border border-gray-200">
                      <Monitor size={14} className="text-primary" />
                      <span className="text-gray-700">Ordinateur</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs bg-white px-3 py-1.5 rounded-full border border-gray-200">
                      <Tablet size={14} className="text-primary" />
                      <span className="text-gray-700">Tablette</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs bg-white px-3 py-1.5 rounded-full border border-gray-200">
                      <Smartphone size={14} className="text-primary" />
                      <span className="text-gray-700">Téléphone</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Boutons */}
            <div className="flex gap-3">
              <a
                href="https://app.kriolaplasma.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-primary hover:bg-primary-dark text-white py-3 px-4 rounded-lg font-medium transition-colors duration-300 text-center"
              >
                Accéder à la version web
              </a>
              <button
                onClick={() => setShowComingSoonModal(false)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Fermer
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    
     </>
  );
};

export default Home;