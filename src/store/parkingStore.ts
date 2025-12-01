import { create } from 'zustand';
import type { ParkingSpot, Vehicle, ParkingSession, User, ParkingStats } from '../types';

interface ParkingStore {
  // State
  parkingSpots: ParkingSpot[];
  vehicles: Vehicle[];
  sessions: ParkingSession[];
  currentUser: User | null;
  stats: ParkingStats;
  theme: 'light' | 'dark';
  
  // Actions
  setParkingSpots: (spots: ParkingSpot[]) => void;
  addVehicle: (vehicle: Vehicle) => void;
  removeVehicle: (id: string) => void;
  occupySpot: (spotId: string, vehicleId: string) => void;
  freeSpot: (spotId: string) => void;
  setCurrentUser: (user: User | null) => void;
  updateStats: (stats: Partial<ParkingStats>) => void;
  toggleTheme: () => void;
}

export const useParkingStore = create<ParkingStore>((set) => ({
  // Initial state
  parkingSpots: generateMockParkingSpots(),
  vehicles: [],
  sessions: [],
  currentUser: null,
  stats: {
    totalSpots: 100,
    occupiedSpots: 0,
    availableSpots: 100,
    revenue: 0,
    averageDuration: 0,
  },
  theme: 'light',
  
  // Actions
  setParkingSpots: (spots) => set({ parkingSpots: spots }),
  
  addVehicle: (vehicle) => set((state) => ({
    vehicles: [...state.vehicles, vehicle],
  })),
  
  removeVehicle: (id) => set((state) => ({
    vehicles: state.vehicles.filter((v) => v.id !== id),
  })),
  
  occupySpot: (spotId, _vehicleId) => set((state) => ({
    parkingSpots: state.parkingSpots.map((spot) =>
      spot.id === spotId ? { ...spot, isOccupied: true } : spot
    ),
  })),
  
  freeSpot: (spotId) => set((state) => ({
    parkingSpots: state.parkingSpots.map((spot) =>
      spot.id === spotId ? { ...spot, isOccupied: false } : spot
    ),
  })),
  
  setCurrentUser: (user) => set({ currentUser: user }),
  
  updateStats: (stats) => set((state) => ({
    stats: { ...state.stats, ...stats },
  })),
  
  toggleTheme: () => set((state) => ({
    theme: state.theme === 'light' ? 'dark' : 'light',
  })),
}));

// Mock data generator
function generateMockParkingSpots(): ParkingSpot[] {
  const spots: ParkingSpot[] = [];
  const floors = ['RDC', '1', '2', '3'];
  const sections = ['A', 'B', 'C', 'D'];
  
  let id = 1;
  floors.forEach((_floor, floorIndex) => {
    sections.forEach((section) => {
      for (let i = 1; i <= 25; i++) {
        spots.push({
          id: `spot-${id}`,
          number: `${section}${i}`,
          isOccupied: Math.random() > 0.7,
          floor: floorIndex,
          section,
        });
        id++;
      }
    });
  });
  
  return spots;
}
