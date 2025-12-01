import React from 'react';
import { motion } from 'framer-motion';
import { Car, User } from 'lucide-react';
import clsx from 'clsx';

interface ParkingSpot {
  id: string;
  number: string;
  isOccupied: boolean;
  floor: number;
  section: string;
  vehiclePlate?: string;
  reservedBy?: string;
}

interface ParkingGridProps {
  spots: ParkingSpot[];
  onSpotClick?: (spot: ParkingSpot) => void;
  showDetails?: boolean;
  compact?: boolean;
}

export const ParkingGrid: React.FC<ParkingGridProps> = ({
  spots,
  onSpotClick,
  showDetails = true,
  compact = false,
}) => {
  // Grouper par étage et section
  const groupedSpots = spots.reduce((acc, spot) => {
    const floor = spot.floor;
    if (!acc[floor]) {
      acc[floor] = {};
    }
    if (!acc[floor][spot.section]) {
      acc[floor][spot.section] = [];
    }
    acc[floor][spot.section].push(spot);
    return acc;
  }, {} as Record<number, Record<string, ParkingSpot[]>>);

  const floors = Object.keys(groupedSpots).sort((a, b) => Number(a) - Number(b));

  const occupiedCount = spots.filter(s => s.isOccupied).length;
  const availableCount = spots.length - occupiedCount;

  return (
    <div className="space-y-6">
      {/* Stats Header */}
      {showDetails && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {spots.length}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Places totales</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {availableCount}
            </div>
            <div className="text-sm text-green-700 dark:text-green-300">Disponibles</div>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4 border border-red-200 dark:border-red-800">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {occupiedCount}
            </div>
            <div className="text-sm text-red-700 dark:text-red-300">Occupées</div>
          </div>
          <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-4 border border-primary-200 dark:border-primary-800">
            <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              {((availableCount / spots.length) * 100).toFixed(0)}%
            </div>
            <div className="text-sm text-primary-700 dark:text-primary-300">Disponibilité</div>
          </div>
        </div>
      )}

      {/* Légende */}
      {showDetails && (
        <div className="flex flex-wrap gap-4 bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <Car className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-slate-700 dark:text-slate-300">Disponible</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
              <Car className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-slate-700 dark:text-slate-300">Occupée</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-slate-700 dark:text-slate-300">Réservée</span>
          </div>
        </div>
      )}

      {/* Grille par étage */}
      <div className="space-y-8">
        {floors.map((floorNum) => {
          const floor = groupedSpots[Number(floorNum)];
          const sections = Object.keys(floor).sort();

          return (
            <motion.div
              key={floorNum}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                {floorNum === '0' ? 'Rez-de-chaussée' : `Étage ${floorNum}`}
              </h3>

              <div className="space-y-6">
                {sections.map((section) => (
                  <div key={section}>
                    <div className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-3">
                      Section {section}
                    </div>
                    <div
                      className={clsx(
                        'grid gap-2',
                        compact
                          ? 'grid-cols-8 sm:grid-cols-12 md:grid-cols-16'
                          : 'grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10'
                      )}
                    >
                      {floor[section].map((spot) => {
                        const isReserved = spot.reservedBy && !spot.isOccupied;
                        
                        return (
                          <motion.button
                            key={spot.id}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onSpotClick?.(spot)}
                            className={clsx(
                              'relative rounded-lg flex flex-col items-center justify-center text-xs font-medium cursor-pointer transition-all',
                              compact ? 'aspect-square p-1' : 'aspect-square p-2 sm:p-3',
                              spot.isOccupied
                                ? 'bg-red-500 text-white hover:bg-red-600 shadow-md'
                                : isReserved
                                ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-md'
                                : 'bg-green-500 text-white hover:bg-green-600 shadow-md',
                              'border-2',
                              spot.isOccupied
                                ? 'border-red-600'
                                : isReserved
                                ? 'border-orange-600'
                                : 'border-green-600'
                            )}
                            title={`Place ${spot.number} - ${
                              spot.isOccupied
                                ? `Occupée${spot.vehiclePlate ? ` (${spot.vehiclePlate})` : ''}`
                                : isReserved
                                ? `Réservée${spot.reservedBy ? ` par ${spot.reservedBy}` : ''}`
                                : 'Disponible'
                            }`}
                          >
                            {!compact && (
                              <Car className="w-3 h-3 sm:w-4 sm:h-4 mb-1" />
                            )}
                            <span className={compact ? 'text-[10px]' : 'text-xs'}>
                              {spot.number}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Info tooltip */}
      {showDetails && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            💡 <strong>Astuce :</strong> Cliquez sur une place disponible (verte) pour la réserver directement.
          </p>
        </div>
      )}
    </div>
  );
};
