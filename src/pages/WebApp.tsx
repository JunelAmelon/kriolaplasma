import { motion } from 'framer-motion';
import {Star, Shield, Zap, Calendar, Bell, Smartphone, Monitor, Tablet, X } from 'lucide-react';
import { useState } from 'react';

const WebApp = () => {
  const [showComingSoonModal, setShowComingSoonModal] = useState(false);
  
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
            📱 Mobile & Web
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="hidden md:block absolute bottom-4 left-4 md:bottom-8 md:left-8 bg-white/80 backdrop-blur-sm px-2 py-1 md:px-4 md:py-2 rounded-full border border-primary/10 text-xs md:text-sm font-medium text-primary"
          >
            🔒 Sécurisé
          </motion.div>
          
          <div className="relative z-10 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6"
            >
              <span className="bg-gradient-to-r from-primary via-primary to-primary-dark bg-clip-text text-transparent">
                Votre Beauté
              </span>
              <br />
              <span className="text-gray-800">Entre Vos Mains</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 md:px-0"
            >
              Gérez vos rendez-vous, suivez vos traitements et restez connecté avec votre programme de soins personnalisé
            </motion.p>
          </div>
        </motion.div>

        {/* Section App Preview - Optimisée mobile */}
        <div className="relative mb-16 md:mb-24">
          {/* Mockup mobile avec positionnement relatif */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-lg md:max-w-md z-10"
          >
            <img
              src="/images/webapp.png"
              alt="Application Web Kriola Plasma"
              className="w-full h-auto lg:w-[90%] lg:mx-auto"
            />
          </motion.div>

          {/* Cartes flottantes - Position absolue modifiée pour mobile */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute -bottom-8 left-2 md:-left-6 md:bottom-auto md:top-1/4 bg-white p-3 md:p-4 rounded-xl shadow-lg border border-gray-100 z-20 w-[140px] md:w-auto"
          >
            <div className="flex items-center gap-2 md:gap-3">
              <div className="p-1 md:p-2 bg-primary/10 rounded-lg">
                <Shield className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <span className="text-xs md:text-sm font-medium">Données sécurisées</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="absolute -top-8 right-2 md:-right-6 md:top-1/2 bg-white p-3 md:p-4 rounded-xl shadow-lg border border-gray-100 z-20 w-[140px] md:w-auto"
          >
            <div className="flex items-center gap-2 md:gap-3">
              <div className="p-1 md:p-2 bg-primary/10 rounded-lg">
                <Zap className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <span className="text-xs md:text-sm font-medium">Interface rapide</span>
            </div>
          </motion.div>
        </div>

        {/* Features - Meilleure disposition mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
          {[
            {
              icon: Calendar,
              title: "Gestion des rendez-vous",
              description: "Prenez et gérez vos rendez-vous en temps réel"
            },
            {
              icon: Bell,
              title: "Notifications intelligentes",
              description: "Rappels personnalisés pour vos soins"
            },
            {
              icon: Star,
              title: "Suivi de progression",
              description: "Visualisez l'évolution de vos résultats"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
              className="bg-white p-4 md:p-6 rounded-lg md:rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-start gap-3 md:gap-4">
                <div className="p-2 md:p-3 bg-primary/10 rounded-lg">
                  <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2">{feature.title}</h3>
                  <p className="text-sm md:text-base text-gray-600">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Boutons de téléchargement - Optimisé mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <div className="mb-6 md:mb-8 text-center">
            <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1 md:mb-2">Disponible sur toutes les plateformes</h3>
            <p className="text-gray-600 max-w-xl mx-auto text-sm md:text-base">
              Téléchargez l'application mobile ou accédez-y depuis votre navigateur
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8 md:mb-12 w-full max-w-md mx-auto">
            <button
              onClick={() => setShowComingSoonModal(true)}
              className="group flex-1 min-w-[160px]"
            >
              <div className="bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-3 border border-gray-200 hover:border-gray-300">
                <div className="p-1 rounded-md bg-gray-100 group-hover:bg-gray-200 transition-colors">
                  <div className="p-1 rounded-md bg-gray-100 group-hover:bg-gray-200 transition-colors">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/179/179309.png"
                      alt="App Store"
                      className="h-6 w-6"
                    />
                  </div>
                </div>
                <div className="text-left">
                  <div className="text-xs text-gray-500">Télécharger sur</div>
                  <div className="font-semibold text-gray-900 text-sm">App Store</div>
                </div>
              </div>
            </button>

            <button
              onClick={() => setShowComingSoonModal(true)}
              className="group flex-1 min-w-[160px]"
            >
              <div className="bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-3 border border-gray-200 hover:border-gray-300">
                <div className="p-1 rounded-md bg-gray-100 group-hover:bg-gray-200 transition-colors">
                  <div className="p-1 rounded-md bg-gray-100 group-hover:bg-gray-200 transition-colors">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/732/732208.png"
                      alt="Google Play"
                      className="h-6 w-6"
                    />
                  </div>
                </div>
                <div className="text-left">
                  <div className="text-xs text-gray-500">Disponible sur</div>
                  <div className="font-semibold text-gray-900 text-sm">Google Play</div>
                </div>
              </div>
            </button>
          </div>

          <a
            href="https://app.kriolaplasma.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition-colors duration-300 shadow-md hover:shadow-lg text-sm md:text-base"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="5" width="18" height="14" rx="2"/>
              <path d="M8 17h8"/>
              <path d="M12 13v4"/>
            </svg>
            Accéder à la version web
          </a>
        </motion.div>
      </main>
      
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
                  <Monitor className="w-5 h-5 text-primary" />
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
    </div>
  );
};

export default WebApp;