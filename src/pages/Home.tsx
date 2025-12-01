import React from 'react';
import { motion } from 'framer-motion';
import { Car, Shield, Clock, MapPin, ChevronRight, Star, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Navbar, Footer } from '../components';
import clsx from 'clsx';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Car className="w-8 h-8" />,
      title: 'Réservation Facile',
      description: 'Réservez votre place en quelques clics, à tout moment et depuis n\'importe où',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Parking Sécurisé',
      description: 'Surveillance 24/7 et système de sécurité avancé pour votre tranquillité',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Disponibilité en Temps Réel',
      description: 'Consultez en direct les places disponibles et leur localisation exacte',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Emplacements Premium',
      description: 'Des parkings situés aux meilleurs emplacements de la ville',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const benefits = [
    'Pas de frais cachés',
    'Annulation gratuite',
    'Places garanties',
    'Paiement sécurisé',
    'Application mobile',
    'Support 24/7',
  ];

  const testimonials = [
    {
      name: 'Marie Dupont',
      role: 'Utilisatrice régulière',
      content: 'Application parfaite ! Je trouve toujours une place près de mon bureau. Plus de stress le matin !',
      rating: 5,
    },
    {
      name: 'Jean Martin',
      role: 'Professionnel',
      content: 'Service impeccable. Les prix sont transparents et la réservation est instantanée.',
      rating: 5,
    },
    {
      name: 'Sophie Bernard',
      role: 'Cliente satisfaite',
      content: 'Très pratique pour mes déplacements en ville. Je recommande à 100% !',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Navbar */}
      <Navbar
        onLoginClick={() => navigate('/login')}
        onSignupClick={() => navigate('/signup')}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-16 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                Trouvez votre{' '}
                <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  place idéale
                </span>
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                Réservez votre place de parking en quelques secondes. 
                Simple, rapide et sécurisé.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigate('/signup')}
                  className="group"
                >
                  Commencer gratuitement
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/login')}
                >
                  Se connecter
                </Button>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">500+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Places disponibles</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">10K+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Utilisateurs</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">4.9</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Note moyenne</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-slate-800 p-8">
                <div className="aspect-video bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 rounded-2xl flex items-center justify-center">
                  <Car className="w-32 h-32 text-primary-600 dark:text-primary-400" />
                </div>
              </div>
              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-4 border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <Check className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">Place réservée !</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">A3 - Niveau 2</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Pourquoi nous choisir ?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Une expérience de stationnement simple et sans tracas
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, featureIndex) => (
              <motion.div
                key={`feature-${featureIndex}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: featureIndex * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all"
              >
                <div className={clsx(
                  'w-16 h-16 rounded-xl bg-gradient-to-br',
                  feature.color,
                  'flex items-center justify-center text-white mb-4'
                )}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
                Des avantages qui font la différence
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                Profitez d'une expérience premium avec des services pensés pour vous simplifier la vie.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {benefits.map((benefit, benefitIndex) => (
                  <div key={`benefit-${benefitIndex}`} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                    </div>
                    <span className="text-slate-700 dark:text-slate-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl p-8 text-white">
                <div className="mb-6">
                  <div className="text-5xl font-bold mb-2">-50%</div>
                  <div className="text-xl">sur votre première réservation</div>
                </div>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/signup')}
                  className="bg-white text-primary-600 hover:bg-slate-50 border-white w-full"
                >
                  Profiter de l'offre
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Ce que disent nos utilisateurs
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Des milliers d'utilisateurs satisfaits chaque jour
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, testimonialIndex) => (
              <motion.div
                key={`testimonial-${testimonialIndex}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: testimonialIndex * 0.1 }}
                className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                    <Star key={`star-${testimonialIndex}-${starIndex}`} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-4">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{testimonial.name}</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Prêt à garer votre voiture ?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Rejoignez des milliers d'utilisateurs et profitez d'une expérience de stationnement unique
            </p>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/signup')}
              className="bg-white text-primary-600 hover:bg-slate-50 border-white"
            >
              Créer un compte gratuitement
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};
