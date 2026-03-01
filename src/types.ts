export type VehicleType = 'sedan' | 'van' | 'luxury';

export interface Vehicle {
  id: string;
  type: VehicleType;
  name: string;
  description: string;
  capacity: number;
  luggage: number;
  priceMAD: number;
  imageUrl: string;
}

export interface Reservation {
  id: string;
  customerName: string;
  whatsapp: string;
  date: string;
  time: string;
  passengers: number;
  direction: 'to_airport' | 'from_airport';
  flightNumber?: string;
  vehicleId: string;
  status: 'pending' | 'assigned' | 'completed' | 'cancelled';
  assignedCompany?: string;
  createdAt: string;
}

export const PARTNER_COMPANIES = [
  'Atlas Transfers',
  'Casa Premium Rides',
  'Morocco VIP Transport',
  'Elite Shuttle',
  'Royal Fleet'
];
