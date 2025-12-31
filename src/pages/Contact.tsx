import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, Star, Shield, Award } from 'lucide-react';
import emailjs from '@emailjs/browser';
import SuccessToast from '../components/SuccessToast';

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      // Identifiants EmailJS
      const serviceId = 'service_44vrjjt';
      const templateId = 'template_zey1pi4';
      const publicKey = 'TyfUIOOjSF2kbLmzi';

      const result = await emailjs.sendForm(
        serviceId,
        templateId,
        form.current as HTMLFormElement,
        publicKey
      );

      console.log('EmailJS response:', result);
      // Définir le message et afficher le toast
      setToastMessage('Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.');
      setSuccess(true);
      // Réinitialiser le formulaire
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        postalCode: '',
        country: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (err) {
      console.error('Erreur lors de l\'envoi de l\'email:', err);
      setError('Une erreur est survenue lors de l\'envoi du message. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  // Fonction pour fermer le toast
  const closeToast = () => {
    setSuccess(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary/5">
      {/* Toast de succès */}
      <SuccessToast 
        show={success} 
        message={toastMessage} 
        onClose={closeToast} 
        duration={5000} 
      />
      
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
            ✨ Expert certifié
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="hidden md:block absolute bottom-4 left-4 md:bottom-8 md:left-8 bg-white/80 backdrop-blur-sm px-2 py-1 md:px-4 md:py-2 rounded-full border border-primary/10 text-xs md:text-sm font-medium text-primary"
          >
            📞 Réponse 24h
          </motion.div>
          
          <div className="relative z-10 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6"
            >
              <span className="bg-gradient-to-r from-primary via-primary to-primary-dark bg-clip-text text-transparent">
                Une Question ?
              </span>
              <br />
              <span className="text-gray-800">Parlons-en</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 md:px-0"
            >
              Notre équipe d'experts est à votre disposition pour répondre à toutes vos questions et vous accompagner dans votre parcours beauté
            </motion.p>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex justify-center gap-8 mt-8 flex-wrap"
            >
              {[
                { icon: Star, text: "4.9/5 - 150+ avis" },
                { icon: Shield, text: "100% sécurisé" },
                { icon: Award, text: "Expert certifié" }
              ].map((badge, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex items-center gap-2 text-gray-600 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/10"
                >
                  <badge.icon size={20} className="text-primary" />
                  <span className="text-sm font-medium">{badge.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="relative"
          >
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <div className="absolute -top-4 -right-4 bg-primary text-white px-6 py-2 rounded-full text-sm font-medium">
                Réponse sous 24h
              </div>
              
              <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600">
                    {error}
                  </div>
                )}
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                      placeholder="Votre prénom"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                      placeholder="Votre nom"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                    placeholder="votre@email.com"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                      placeholder="Votre adresse"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                      placeholder="Votre ville"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Code Postal</label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                      placeholder="Code postal"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pays</label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                      placeholder="Votre pays"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                    placeholder="Votre numéro de téléphone"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sujet</label>
                  <select 
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                    required
                    aria-label="Sujet du message"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="rdv">Prise de rendez-vous</option>
                    <option value="info">Demande d'informations</option>
                    <option value="prix">Demande de devis</option>
                    <option value="autre">Autre demande</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300"
                    placeholder="Votre message..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? 'Envoi en cours...' : 'Envoyer le message'}
                  {!loading && <Send size={16} className="group-hover:translate-x-1 transition-transform" />}
                </button>
              </form>
            </div>
          </motion.div>

          {/* Right Column - Image and Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="space-y-8"
          >
            {/* Featured Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl h-[400px]">
              <img
                src="https://img.freepik.com/photos-gratuite/femme-afro-americaine-surprise-satisfaite-parle-joyeusement-son-smartphone-reaction-heureuse-nouvelles-impressionnantes-discute-rumeurs-inattendues-profite-belle-conversation_273609-39202.jpg?t=st=1767175972~exp=1767179572~hmac=c544ac419142c414c48a2f8241142f8cf1c09d42a90fc5b76dcc1b64287ab834"
                alt="Contact Kriola Plasma"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h2 className="text-2xl font-bold mb-2">Prenez Rendez-vous</h2>
                <p className="text-white/80">
                  Notre équipe d'experts est à votre disposition pour répondre à toutes vos questions.
                </p>
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phone */}
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Téléphone</h3>
                <p className="text-gray-600 mb-4">Nous sommes disponibles du lundi au samedi</p>
                <a href="tel:+33123456789" className="text-primary font-medium hover:underline">
                +33 6 29 50 03 38
                </a>
              </div>

              {/* Email */}
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <p className="text-gray-600 mb-4">Réponse sous 24h ouvrées</p>
                <a href="mailto:contact@kriolaplasma.com" className="text-primary font-medium hover:underline">
                  contact@kriolaplasma.com
                </a>
              </div>

              {/* Address */}
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Adresse</h3>
                <p className="text-gray-600 mb-4">Venez nous rencontrer</p>
                <address className="not-italic text-primary font-medium">
                16 RUE ERNEST RENAN <br />
                94700 MAISONS-ALFORT, France
                </address>
              </div>

              {/* Hours */}
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Horaires</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex justify-between">
                    <span>Lundi - Mardi:</span>
                    <span>12h - 19h</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Mercredi - Samedi:</span>
                    <span>10h - 19h</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Dimanche:</span>
                    <span>Fermé</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Contact;