import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      common: {
        welcome: 'Welcome',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        edit: 'Edit',
        search: 'Search',
        loading: 'Loading...',
      },
      parking: {
        title: 'Parking Management',
        available: 'Available',
        occupied: 'Occupied',
        reserved: 'Reserved',
        totalSpots: 'Total Spots',
        floor: 'Floor',
        section: 'Section',
        vehicle: 'Vehicle',
        entryTime: 'Entry Time',
        exitTime: 'Exit Time',
        duration: 'Duration',
        cost: 'Cost',
      },
    },
  },
  fr: {
    translation: {
      common: {
        welcome: 'Bienvenue',
        save: 'Enregistrer',
        cancel: 'Annuler',
        delete: 'Supprimer',
        edit: 'Modifier',
        search: 'Rechercher',
        loading: 'Chargement...',
      },
      parking: {
        title: 'Gestion du Parking',
        available: 'Disponible',
        occupied: 'Occupé',
        reserved: 'Réservé',
        totalSpots: 'Places Totales',
        floor: 'Étage',
        section: 'Section',
        vehicle: 'Véhicule',
        entryTime: 'Heure d\'entrée',
        exitTime: 'Heure de sortie',
        duration: 'Durée',
        cost: 'Coût',
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
