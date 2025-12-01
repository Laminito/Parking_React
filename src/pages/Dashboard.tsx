import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Car, Clock, MapPin, Calendar, Filter, Search, Plus } from 'lucide-react';
import { Button, ReservationModal, ParkingGrid } from '../components';
import clsx from 'clsx';

interface ParkingSpotCardProps {
  id: string;
  name: string;
  address: string;
  distance: string;
  price: number;
  availability: number;
  totalSpots: number;
  image?: string;
  onReserve: () => void;
}

const ParkingSpotCard: React.FC<ParkingSpotCardProps> = ({
  name,
  address,
  distance,
  price,
  availability,
  totalSpots,
  image,
  onReserve,
}) => {
  const availabilityPercent = (availability / totalSpots) * 100;
  const isLowAvailability = availabilityPercent < 30;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700 transition-all"
    >
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900">
        {image ? (
          <img src={image} alt={name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Car className="w-20 h-20 text-primary-600 dark:text-primary-400" />
          </div>
        )}
        <div className="absolute top-4 right-4 bg-white dark:bg-slate-800 rounded-full px-3 py-1 text-sm font-medium text-slate-900 dark:text-white shadow-lg">
          {distance}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
          {name}
        </h3>
        <div className="flex items-start gap-2 text-slate-600 dark:text-slate-400 mb-4">
          <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
          <span className="text-sm">{address}</span>
        </div>

        {/* Availability */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-slate-600 dark:text-slate-400">Disponibilité</span>
            <span className={clsx(
              'font-medium',
              isLowAvailability ? 'text-orange-600 dark:text-orange-400' : 'text-green-600 dark:text-green-400'
            )}>
              {availability}/{totalSpots} places
            </span>
          </div>
          <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className={clsx(
                'h-full rounded-full transition-all',
                isLowAvailability ? 'bg-orange-500' : 'bg-green-500'
              )}
              style={{ width: `${availabilityPercent}%` }}
            />
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {price} FCFA
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">par heure</div>
          </div>
          <Button
            variant="primary"
            onClick={onReserve}
            disabled={availability === 0}
          >
            {availability === 0 ? 'Complet' : 'Réserver'}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

interface ReservationCardProps {
  id: string;
  parkingName: string;
  spot: string;
  date: string;
  time: string;
  duration: string;
  status: 'active' | 'upcoming' | 'completed';
  price: number;
}

const ReservationCard: React.FC<ReservationCardProps> = ({
  parkingName,
  spot,
  date,
  time,
  duration,
  status,
  price,
}) => {
  const statusColors = {
    active: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
    upcoming: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
    completed: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
  };

  const statusLabels = {
    active: 'En cours',
    upcoming: 'À venir',
    completed: 'Terminé',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="font-bold text-slate-900 dark:text-white mb-1">{parkingName}</h4>
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <MapPin className="w-4 h-4" />
            <span>Place {spot}</span>
          </div>
        </div>
        <span className={clsx('px-3 py-1 rounded-full text-xs font-medium', statusColors[status])}>
          {statusLabels[status]}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-3">
        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <Calendar className="w-4 h-4" />
          <span>{date}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <Clock className="w-4 h-4" />
          <span>{time} ({duration})</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
        <span className="text-lg font-bold text-primary-600 dark:text-primary-400">{price}€</span>
        {status === 'active' && (
          <Button variant="outline" size="sm">Terminer</Button>
        )}
      </div>
    </motion.div>
  );
};

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'explore' | 'reservations' | 'parking-view'>('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'nearby' | 'cheapest'>('all');
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [selectedParking, setSelectedParking] = useState<{
    name: string;
    address: string;
    price: number;
  } | null>(null);

  // Mock data - remplacer par de vraies données
  const parkingSpots = [
    {
      id: '1',
      name: 'Parking Central',
      address: '15 Rue de la République, Paris 75001',
      distance: '0.5 km',
      price: 2300,
      availability: 15,
      totalSpots: 50,
    },
    {
      id: '2',
      name: 'Parking Gare du Nord',
      address: '18 Rue de Dunkerque, Paris 75010',
      distance: '1.2 km',
      price: 2600,
      availability: 8,
      totalSpots: 40,
    },
    {
      id: '3',
      name: 'Parking Les Halles',
      address: '1 Place Marguerite de Navarre, Paris 75001',
      distance: '0.8 km',
      price: 3300,
      availability: 25,
      totalSpots: 100,
    },
    {
      id: '4',
      name: 'Parking Saint-Lazare',
      address: '13 Rue d\'Amsterdam, Paris 75008',
      distance: '1.5 km',
      price: 2000,
      availability: 12,
      totalSpots: 60,
    },
  ];

  const reservations: ReservationCardProps[] = [
    {
      id: '1',
      parkingName: 'Parking Central',
      spot: 'A12',
      date: '01/12/2025',
      time: '14:00',
      duration: '2h',
      status: 'active',
      price: 4600,
    },
    {
      id: '2',
      parkingName: 'Parking Gare du Nord',
      spot: 'B5',
      date: '02/12/2025',
      time: '09:00',
      duration: '4h',
      status: 'upcoming',
      price: 10400,
    },
    {
      id: '3',
      parkingName: 'Parking Les Halles',
      spot: 'C8',
      date: '28/11/2025',
      time: '16:00',
      duration: '3h',
      status: 'completed',
      price: 9900,
    },
  ];

  // Générer des places de parking pour la visualisation
  const generateParkingSpots = () => {
    const spots = [];
    const floors = [0, 1, 2, 3];
    const sections = ['A', 'B', 'C', 'D'];
    let id = 1;

    for (const floor of floors) {
      for (const section of sections) {
        for (let i = 1; i <= 15; i++) {
          spots.push({
            id: `spot-${id}`,
            number: `${section}${i}`,
            isOccupied: Math.random() > 0.65, // 35% occupé
            floor,
            section,
            vehiclePlate: Math.random() > 0.7 ? `AB-${Math.floor(Math.random() * 999)}-CD` : undefined,
            reservedBy: Math.random() > 0.85 ? 'Client réservé' : undefined,
          });
          id++;
        }
      }
    }
    return spots;
  };

  const allParkingSpots = generateParkingSpots();

  const handleSpotClick = (spot: any) => {
    if (!spot.isOccupied && !spot.reservedBy) {
      // Ouvrir le modal de réservation pour cette place spécifique
      setSelectedParking({
        name: 'Parking Central',
        address: `Place ${spot.number} - ${spot.floor === 0 ? 'RDC' : `Étage ${spot.floor}`}, Section ${spot.section}`,
        price: 2300,
      });
      setShowReservationModal(true);
    }
  };

  const handleReserve = (parkingId: string) => {
    const parking = parkingSpots.find(p => p.id === parkingId);
    if (parking) {
      setSelectedParking({
        name: parking.name,
        address: parking.address,
        price: parking.price,
      });
      setShowReservationModal(true);
    }
  };

  const filteredParkings = parkingSpots.filter(parking =>
    parking.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    parking.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Tableau de Bord
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Gérez vos réservations et trouvez le parking idéal
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('explore')}
            className={clsx(
              'px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap',
              activeTab === 'explore'
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
            )}
          >
            Explorer les parkings
          </button>
          <button
            onClick={() => setActiveTab('parking-view')}
            className={clsx(
              'px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap',
              activeTab === 'parking-view'
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
            )}
          >
            Vue du parking
          </button>
          <button
            onClick={() => setActiveTab('reservations')}
            className={clsx(
              'px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap',
              activeTab === 'reservations'
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
            )}
          >
            Mes réservations
          </button>
        </div>

        {/* Explore Tab */}
        {activeTab === 'explore' && (
          <>
            {/* Search & Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 mb-8 shadow-lg border border-slate-200 dark:border-slate-700">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Rechercher un parking..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  />
                </div>

                {/* Filters */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedFilter('all')}
                    className={clsx(
                      'px-4 py-3 rounded-xl font-medium transition-all flex items-center gap-2',
                      selectedFilter === 'all'
                        ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                    )}
                  >
                    <Filter className="w-4 h-4" />
                    Tous
                  </button>
                  <button
                    onClick={() => setSelectedFilter('nearby')}
                    className={clsx(
                      'px-4 py-3 rounded-xl font-medium transition-all',
                      selectedFilter === 'nearby'
                        ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                    )}
                  >
                    À proximité
                  </button>
                  <button
                    onClick={() => setSelectedFilter('cheapest')}
                    className={clsx(
                      'px-4 py-3 rounded-xl font-medium transition-all',
                      selectedFilter === 'cheapest'
                        ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                    )}
                  >
                    Moins cher
                  </button>
                </div>
              </div>
            </div>

            {/* Parking Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredParkings.map((parking) => (
                <ParkingSpotCard
                  key={parking.id}
                  {...parking}
                  onReserve={() => handleReserve(parking.id)}
                />
              ))}
            </div>
          </>
        )}

        {/* Parking View Tab */}
        {activeTab === 'parking-view' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Vue en temps réel du parking
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Cliquez sur une place disponible (verte) pour la réserver
              </p>
            </div>

            <ParkingGrid
              spots={allParkingSpots}
              onSpotClick={handleSpotClick}
              showDetails={true}
            />
          </div>
        )}

        {/* Reservations Tab */}
        {activeTab === 'reservations' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Mes réservations
              </h2>
              <Button variant="primary" className="group">
                <Plus className="w-5 h-5 mr-2" />
                Nouvelle réservation
              </Button>
            </div>

            {reservations.map((reservation) => (
              <ReservationCard key={reservation.id} {...reservation} />
            ))}

            {reservations.length === 0 && (
              <div className="text-center py-12">
                <Car className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                <p className="text-slate-600 dark:text-slate-400">
                  Vous n'avez aucune réservation pour le moment
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Reservation Modal */}
      {selectedParking && (
        <ReservationModal
          isOpen={showReservationModal}
          onClose={() => {
            setShowReservationModal(false);
            setSelectedParking(null);
          }}
          parkingName={selectedParking.name}
          parkingAddress={selectedParking.address}
          pricePerHour={selectedParking.price}
        />
      )}
    </div>
  );
};
