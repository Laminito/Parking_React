import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, MapPin, CreditCard, Check } from 'lucide-react';
import { Button } from './Button';
import clsx from 'clsx';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  parkingName: string;
  parkingAddress: string;
  pricePerHour: number;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
  parkingName,
  parkingAddress,
  pricePerHour,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState({
    date: '',
    startTime: '',
    duration: '2',
    vehiclePlate: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
  });

  const duration = parseInt(formData.duration) || 0;
  const totalPrice = pricePerHour * duration;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((step + 1) as 1 | 2 | 3);
    } else {
      // Finaliser la réservation
      console.log('Réservation confirmée:', formData);
      onClose();
      // Reset
      setStep(1);
      setFormData({
        date: '',
        startTime: '',
        duration: '2',
        vehiclePlate: '',
        cardNumber: '',
        cardExpiry: '',
        cardCVC: '',
      });
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-6 z-10">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </button>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Nouvelle Réservation
              </h2>
              <p className="text-slate-600 dark:text-slate-400">{parkingName}</p>

              {/* Progress Steps */}
              <div className="flex items-center gap-2 mt-6">
                {[1, 2, 3].map((stepNumber) => (
                  <React.Fragment key={stepNumber}>
                    <div
                      className={clsx(
                        'flex items-center justify-center w-8 h-8 rounded-full font-medium text-sm transition-all',
                        step >= stepNumber
                          ? 'bg-primary-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                      )}
                    >
                      {step > stepNumber ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        stepNumber
                      )}
                    </div>
                    {stepNumber < 3 && (
                      <div
                        className={clsx(
                          'flex-1 h-1 rounded transition-all',
                          step > stepNumber
                            ? 'bg-primary-600'
                            : 'bg-slate-200 dark:bg-slate-700'
                        )}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Content */}
            <form onSubmit={handleSubmit} className="p-6">
              {/* Step 1: Date & Time */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                      Quand souhaitez-vous stationner ?
                    </h3>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          <Calendar className="w-4 h-4 inline mr-2" />
                          Date
                        </label>
                        <input
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          required
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          <Clock className="w-4 h-4 inline mr-2" />
                          Heure de début
                        </label>
                        <input
                          type="time"
                          value={formData.startTime}
                          onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Durée (heures)
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {['1', '2', '4', '8'].map((dur) => (
                          <button
                            key={dur}
                            type="button"
                            onClick={() => setFormData({ ...formData, duration: dur })}
                            className={clsx(
                              'px-4 py-3 rounded-lg font-medium transition-all',
                              formData.duration === dur
                                ? 'bg-primary-600 text-white'
                                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                            )}
                          >
                            {dur}h
                          </button>
                        ))}
                      </div>
                      <input
                        type="number"
                        min="1"
                        max="24"
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        className="w-full mt-2 px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Ou entrez une durée personnalisée"
                      />
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-1" />
                      <div>
                        <div className="font-medium text-slate-900 dark:text-white">{parkingName}</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">{parkingAddress}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-600">
                      <span className="text-slate-700 dark:text-slate-300">Total estimé</span>
                      <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                        {totalPrice.toFixed(0)} FCFA
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Vehicle Info */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                      Informations du véhicule
                    </h3>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Plaque d'immatriculation
                      </label>
                      <input
                        type="text"
                        value={formData.vehiclePlate}
                        onChange={(e) => setFormData({ ...formData, vehiclePlate: e.target.value.toUpperCase() })}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent uppercase"
                        placeholder="AB-123-CD"
                        required
                        maxLength={9}
                      />
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                        Entrez votre numéro de plaque au format français
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Payment */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                      <CreditCard className="w-5 h-5 inline mr-2" />
                      Paiement sécurisé
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                          Numéro de carte
                        </label>
                        <input
                          type="text"
                          value={formData.cardNumber}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
                            setFormData({ ...formData, cardNumber: value });
                          }}
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="1234 5678 9012 3456"
                          required
                          maxLength={19}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Date d'expiration
                          </label>
                          <input
                            type="text"
                            value={formData.cardExpiry}
                            onChange={(e) => {
                              let value = e.target.value.replace(/\D/g, '');
                              if (value.length >= 2) {
                                value = value.slice(0, 2) + '/' + value.slice(2, 4);
                              }
                              setFormData({ ...formData, cardExpiry: value });
                            }}
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="MM/AA"
                            required
                            maxLength={5}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            CVC
                          </label>
                          <input
                            type="text"
                            value={formData.cardCVC}
                            onChange={(e) => setFormData({ ...formData, cardCVC: e.target.value.replace(/\D/g, '') })}
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="123"
                            required
                            maxLength={3}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Final Summary */}
                    <div className="mt-6 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-xl p-6 border border-primary-200 dark:border-primary-800">
                      <h4 className="font-bold text-slate-900 dark:text-white mb-4">Récapitulatif</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-600 dark:text-slate-400">Parking</span>
                          <span className="font-medium text-slate-900 dark:text-white">{parkingName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600 dark:text-slate-400">Date</span>
                          <span className="font-medium text-slate-900 dark:text-white">{formData.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600 dark:text-slate-400">Heure</span>
                          <span className="font-medium text-slate-900 dark:text-white">{formData.startTime}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600 dark:text-slate-400">Durée</span>
                          <span className="font-medium text-slate-900 dark:text-white">{formData.duration}h</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600 dark:text-slate-400">Véhicule</span>
                          <span className="font-medium text-slate-900 dark:text-white">{formData.vehiclePlate}</span>
                        </div>
                        <div className="flex justify-between pt-3 border-t border-primary-200 dark:border-primary-700">
                          <span className="font-bold text-slate-900 dark:text-white">Total</span>
                          <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                            {totalPrice.toFixed(0)} FCFA
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Actions */}
              <div className="flex gap-3 mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                {step > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep((step - 1) as 1 | 2 | 3)}
                    className="flex-1"
                  >
                    Retour
                  </Button>
                )}
                <Button
                  type="submit"
                  variant="primary"
                  className="flex-1"
                >
                  {step === 3 ? 'Confirmer et payer' : 'Continuer'}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
