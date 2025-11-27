export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  preferences?: string[];
  avatar?: string;
}

export enum ProductType {
  FLIGHT = 'FLIGHT',
  HOTEL = 'HOTEL',
  TOUR = 'TOUR'
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  departure: string; // Airport code
  destination: string; // Airport code
  departureTime: string;
  arrivalTime: string;
  price: number;
  stops: number;
  duration: string; // e.g., "5h 30m"
  logo: string;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  description: string;
  rating: number;
  pricePerNight: number;
  amenities: string[];
  imageUrl: string; // Main thumbnail
  images: string[]; // Gallery
  stars: number;
  reviews: Review[];
  coordinates: { lat: number; lng: number };
}

export interface Tour {
  id: string;
  name: string;
  destination: string;
  description: string;
  duration: string; // e.g., "3 Days"
  price: number;
  rating: number;
  imageUrl: string;
  images: string[];
  activities: string[];
  itinerary: string[];
  reviews: Review[];
}

export interface Booking {
  id: string;
  userId: string;
  productType: ProductType;
  productId: string;
  date: string;
  totalPrice: number;
  status: 'CONFIRMED' | 'PENDING' | 'CANCELLED';
  details: any; // Snapshot of the product at booking time
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
