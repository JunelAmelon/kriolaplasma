import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Search, Truck, Clock, Shield, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import ProductCard from '../components/ProductCard';
import Cart from '../components/Cart';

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
  },
  {
    id: 5,
    name: "Huile de jojoba",
    price: "23€", // PPC
    rating: 4.8,
    image: "/images/produit/produit5.png",
    description: "Hydrate naturellement et adoucit la peau, idéale pour un soin quotidien régénérant complet."
  },
  {
    id: 6,
    name: "Lotion nettoyante",
    price: "19,50€", // PPC Lotion de nettoyage
    rating: 4.5,
    image: "/images/produit/produit6.png",
    description: "Purifie en douceur grâce à l’extrait de pomme de terre native des Andes péruviennes."
  },
  {
    id: 7,
    name: "Shampooing pour cheveux gras",
    price: "24€", // PPC Shampoing de castaña et muña
    rating: 4.4,
    image: "/images/produit/produit7.jpg",
    description: "Élimine l’excès de sébum tout en apportant fraîcheur et équilibre au cuir chevelu."
  },
  {
    id: 8,
    name: "Shampooing pour cheveux secs",
    price: "24€", // PPC Shampoing de castaña et ungurahui
    rating: 4.7,
    image: "/images/produit/produit8.png",
    description: "Hydrate intensément et répare les cheveux grâce à des actifs naturels nourrissants essentiels."
  },
  {
    id: 9,
    name: "Protection solaire",
    price: "27€", // PPC Crème protection solaire
    rating: 4.6,
    image: "/images/produit/produit9.png",
    description: "Protège efficacement la peau grâce aux propriétés de la plante Tara de montagne."
  },
  {
    id: 10,
    name: "Eau tonique",
    price: "23,50€", // PPC Eau tonique de nettoyage
    rating: 4.5,
    image: "/images/produit/produit10.png",
    description: "Rafraîchit et tonifie la peau grâce à la Muña, plante médicinale des Andes."
  },
  {
    id: 11,
    name: "Brume Hydratante Instant",
    price: "25€", // non trouvé dans le tarif
    rating: 4.3,
    image: "/images/produit/produit11.png",
    description: "Spray rafraîchissant aux actifs hydratants pour un coup d'éclat à tout moment"
  }
];


const Boutique = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const { getTotalItems } = useCartStore();
  
  const productsPerPage = 6;

  // Filtrer les produits selon la recherche
  const filteredProducts = useMemo(() => {
    return products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // Calculer les produits pour la page actuelle
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

  // Réinitialiser la page quand on recherche
  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50">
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
            ✨ Premium
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className=" hidden md:block absolute bottom-4 left-4 md:bottom-8 md:left-8 bg-white/80 backdrop-blur-sm px-2 py-1 md:px-4 md:py-2 rounded-full border border-primary/10 text-xs md:text-sm font-medium text-primary"
          >
            🌿 Naturel
          </motion.div>
          
          <div className="relative z-10 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6"
            >
              <span className="bg-gradient-to-r from-primary via-primary to-primary-dark bg-clip-text text-transparent">
                Découvrez nos produits
              </span>
              <br />
              <span className="text-gray-800">d'exception</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 md:px-0"
            >
              Une sélection premium de soins cosmétiques pour révéler votre beauté naturelle et sublimer votre peau au quotidien
            </motion.p>
          </div>
        </motion.div>

        {/* Barre de recherche */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative max-w-md mx-auto mb-12"
        >
          <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 bg-white shadow-lg"
          />
        </motion.div>

        {/* Résultats de recherche */}
        {searchTerm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mb-8"
          >
            <p className="text-gray-600">
              {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''} pour "{searchTerm}"
            </p>
          </motion.div>
        )}

        {/* Grille de produits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {currentProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center items-center gap-4 mb-16"
          >
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white shadow-lg border border-gray-200 hover:border-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              <ChevronLeft size={20} />
              Précédent
            </button>

            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-10 h-10 rounded-xl font-medium transition-all duration-300 ${
                    currentPage === page
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-primary/10 border border-gray-200'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white shadow-lg border border-gray-200 hover:border-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              Suivant
              <ChevronRight size={20} />
            </button>
          </motion.div>
        )}

        {/* Section Services */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center group">
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Truck className="text-primary" size={32} />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Livraison gratuite</h4>
            <p className="text-gray-600">dès 100€</p>
          </div>

          <div className="text-center group">
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Clock className="text-primary" size={32} />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Expédition 24-48h</h4>
            <p className="text-gray-600">partout en France</p>
          </div>

          <div className="text-center group">
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Shield className="text-primary" size={32} />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Garantie 30 jours</h4>
            <p className="text-gray-600">satisfait ou remboursé</p>
          </div>
        </motion.section>
      </main>

      {/* Bouton panier flottant */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-6 right-6 bg-primary text-white p-4 rounded-full shadow-2xl hover:bg-primary-dark transition-colors z-40"
      >
        <ShoppingBag size={24} />
        {getTotalItems() > 0 && (
          <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
            {getTotalItems()}
          </span>
        )}
      </motion.button>

      {/* Cart */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default Boutique;