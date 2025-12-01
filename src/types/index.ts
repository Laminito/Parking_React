export interface ParkingSpot {
  id: string;
  number: string;
  isOccupied: boolean;
  vehicleType?: 'car' | 'motorcycle' | 'truck';
  floor: number;
  section: string;
  reservedBy?: string;
  reservedUntil?: Date;
}

export interface Vehicle {
  id: string;
  plateNumber: string;
  type: 'car' | 'motorcycle' | 'truck';
  ownerName: string;
  ownerPhone: string;
  entryTime: Date;
  exitTime?: Date;
  parkingSpotId?: string;
}

export interface ParkingSession {
  id: string;
  vehicleId: string;
  parkingSpotId: string;
  entryTime: Date;
  exitTime?: Date;
  duration?: number; // in minutes
  cost?: number;
  isPaid: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'operator' | 'user';
  avatar?: string;
}

export interface ParkingStats {
  totalSpots: number;
  occupiedSpots: number;
  availableSpots: number;
  revenue: number;
  averageDuration: number;
}
