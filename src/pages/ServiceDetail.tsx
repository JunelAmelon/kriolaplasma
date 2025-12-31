import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Clock, 
  Star, 
  Check, 
  Zap, 
  Shield, 
  Sun,
  Award,
  Calendar,
  Phone,
  ChevronRight,
  AlertCircle,
  TrendingUp,
  Sparkles,
  Eye,
  Scissors
} from 'lucide-react';
import { servicesDetailedData } from '../data/servicesData';
import { useState } from 'react';

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(0);
  
  const service = servicesDetailedData.find(s => s.slug === slug);
  
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-primary/5">
        <div className="text-center p-8">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle size={48} className="text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-4 text-gray-800">Service non trouvé</h1>
          <p className="text-gray-600 mb-6">Le service que vous recherchez n'existe pas ou a été déplacé.</p>
          <Link 
            to="/services" 
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl hover:bg-primary-dark transition-colors"
          >
            <ArrowLeft size={20} />
            Retour aux services
          </Link>
        </div>
      </div>
    );
  }
  
  const iconMap: { [key: string]: any } = {
    Clock,
    Shield,
    Zap,
    Star,
    Sun,
    Award,
    Eye,
    Scissors
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary/5">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden pt-20 pb-12 sm:pb-16 md:pb-20">
        <div className="absolute inset-0">
          <img 
            src={service.heroImage} 
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        
        {/* Bouton retour */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/services')}
          className="absolute top-24 left-4 sm:left-8 z-20 bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/20 transition-all"
        >
          <ArrowLeft size={20} />
          <span className="hidden sm:inline">Retour aux services</span>
        </motion.button>
        
        {/* Contenu Hero */}
        <div className="relative z-10 h-full flex items-center pt-8 sm:pt-12 md:pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                  {service.category}
                </span>
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Star size={16} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-white font-medium">{service.rating}</span>
                </div>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
                {service.title}
              </h1>
              
              <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-6 sm:mb-8 leading-relaxed">
                {service.subtitle}
              </p>
              
              <div className="flex flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                  <Clock size={20} />
                  <span>{service.duration}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                  <Sparkles size={20} />
                  <span>{service.pricing.base}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <Link
                  to="/reservation"
                  className="bg-gradient-to-r from-primary to-primary-dark text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-2xl transition-all transform hover:scale-105 flex items-center gap-2 group"
                >
                  Réserver maintenant
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link
                  to="/contact"
                  className="bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-8 py-4 rounded-2xl font-semibold hover:bg-white/20 transition-all flex items-center gap-2"
                >
                  <Phone size={20} />
                  Nous contacter
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full animate-bounce" />
          </div>
        </motion.div>
      </section>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
        
        {/* Section "Qu'est-ce que c'est" */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">
            Qu'est-ce que le <span className="text-primary">{service.title}</span> ?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              {service.whatIsIt.description.map((paragraph, index) => (
                <p key={index} className="text-gray-700 leading-relaxed text-lg">
                  {paragraph}
                </p>
              ))}
              
              {service.whatIsIt.technicalDetails && (
                <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg">
                  <h3 className="font-semibold text-primary mb-2 flex items-center gap-2">
                    <Zap size={20} />
                    Détails techniques
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {service.whatIsIt.technicalDetails}
                  </p>
                </div>
              )}
            </div>
            
            {/* Galerie d'images */}
            <div className="space-y-4">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={service.gallery[activeImage]} 
                  alt={`${service.title} - Image ${activeImage + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {service.gallery.length > 1 && (
                <div className="flex gap-2">
                  {service.gallery.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={`flex-1 h-20 rounded-lg overflow-hidden transition-all ${
                        activeImage === index 
                          ? 'ring-4 ring-primary scale-105' 
                          : 'opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img 
                        src={img} 
                        alt={`Miniature ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.section>

        {/* Section Multi-actions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
            {service.multiActions.title}
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto text-lg">
            Le {service.title} est un soin global, multi-zones et multi-objectifs
          </p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.multiActions.categories.map((category, index) => {
              const Icon = iconMap[category.icon] || Star;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-100"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon size={24} className="text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {category.name}
                    </h3>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {category.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-700">
                        <Check size={20} className="text-primary flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {category.stats && (
                    <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-4 rounded-lg border border-primary/20">
                      <div className="flex items-center gap-2 text-primary font-semibold">
                        <TrendingUp size={18} />
                        <span className="text-sm">{category.stats}</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Section Résultats */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 bg-gradient-to-br from-primary/5 to-primary/10 rounded-3xl p-8 md:p-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">
            Des résultats <span className="text-primary">profonds et durables</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles size={28} className="text-green-600" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Immédiat</h3>
              <p className="text-gray-600 text-sm">{service.results.immediate}</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp size={28} className="text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Progressif</h3>
              <p className="text-gray-600 text-sm">{service.results.progressive}</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={28} className="text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Final</h3>
              <p className="text-gray-600 text-sm">{service.results.final}</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Calendar size={24} className="text-primary" />
              <h3 className="font-bold text-gray-800 text-lg">Nombre de séances</h3>
            </div>
            <p className="text-gray-700 mb-4">{service.results.sessions}</p>
            {service.results.maintenance && (
              <p className="text-sm text-gray-600 italic">{service.results.maintenance}</p>
            )}
          </div>
        </motion.section>

        {/* Section Déroulé du soin */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">
            Déroulé du soin & <span className="text-primary">sensations</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                  1
                </div>
                Avant le soin
              </h3>
              <ul className="space-y-2">
                {service.process.before.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700 text-sm">
                    <Check size={16} className="text-primary flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                  2
                </div>
                Pendant le soin
              </h3>
              <ul className="space-y-2">
                {service.process.during.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700 text-sm">
                    <Zap size={16} className="text-primary flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                  3
                </div>
                Sensations
              </h3>
              <ul className="space-y-2">
                {service.process.sensations.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700 text-sm">
                    <Sparkles size={16} className="text-primary flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Section Effets post-soin */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">
            Effets post-soin & <span className="text-primary">protocole</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Effets possibles */}
            <div className="bg-orange-50 rounded-2xl p-8 border border-orange-200">
              <h3 className="font-bold text-xl mb-6 flex items-center gap-2 text-orange-900">
                <AlertCircle size={24} className="text-orange-600" />
                Effets post-soin possibles
              </h3>
              {service.postCare.possibleEffects.length > 0 ? (
                <div className="space-y-4">
                  {service.postCare.possibleEffects.map((effect, index) => (
                    <div key={index} className="bg-white rounded-lg p-4">
                      <div className="font-semibold text-gray-800 mb-1">
                        {effect.effect}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center gap-2">
                        <Clock size={14} />
                        {effect.duration}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-700">Aucun effet secondaire notable. Soin très doux et bien toléré.</p>
              )}
            </div>
            
            {/* Protocole */}
            <div className="bg-green-50 rounded-2xl p-8 border border-green-200">
              <h3 className="font-bold text-xl mb-6 flex items-center gap-2 text-green-900">
                <Shield size={24} className="text-green-600" />
                Protocole à suivre
              </h3>
              <ul className="space-y-3">
                {service.postCare.protocol.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700">
                    <Check size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Timeline */}
          <div className="mt-8 bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="font-bold text-xl mb-6 text-center">Timeline de récupération</h3>
            <div className="flex flex-wrap justify-center gap-6">
              {service.postCare.timeline.map((item, index) => (
                <div key={index} className="text-center w-40">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="font-bold text-primary text-xs">{item.day}</span>
                  </div>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Section Études (si disponible) */}
        {service.studies && service.studies.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 md:p-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">
              Dernières <span className="text-primary">études & innovations</span>
            </h2>
            
            <div className="space-y-6">
              {service.studies.map((study, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Award size={28} className="text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                          {study.year}
                        </span>
                        <span className="text-gray-600 text-sm">{study.source}</span>
                      </div>
                      <p className="text-gray-800 font-medium">{study.result}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}


        {/* CTA Final */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-12 text-center text-white"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Prêt(e) à découvrir le {service.title} ?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Réservez dès maintenant votre consultation gratuite et personnalisée
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/reservation"
              className="bg-white text-primary px-8 py-4 rounded-2xl font-semibold hover:shadow-2xl transition-all transform hover:scale-105 flex items-center gap-2"
            >
              Réserver ma séance
              <Calendar size={20} />
            </Link>
            
            <Link
              to="/contact"
              className="bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-8 py-4 rounded-2xl font-semibold hover:bg-white/20 transition-all flex items-center gap-2"
            >
              <Phone size={20} />
              Poser une question
            </Link>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default ServiceDetail;
