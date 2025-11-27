import { Flight, Hotel, Tour, User, UserRole, Booking, ProductType } from '../types';

// --- Mock Data ---

const MOCK_FLIGHTS: Flight[] = [
  // US & Europe
  { id: 'f1', airline: 'SkyWays', flightNumber: 'SW101', departure: 'NYC', destination: 'LON', departureTime: '2023-11-01T10:00:00', arrivalTime: '2023-11-01T22:00:00', price: 450, stops: 0, duration: '7h', logo: 'https://via.placeholder.com/50?text=SW' },
  { id: 'f2', airline: 'OceanAir', flightNumber: 'OA220', departure: 'NYC', destination: 'PAR', departureTime: '2023-11-02T14:00:00', arrivalTime: '2023-11-03T02:00:00', price: 520, stops: 1, duration: '8h', logo: 'https://via.placeholder.com/50?text=OA' },
  { id: 'f4', airline: 'EuroFly', flightNumber: 'EF456', departure: 'LON', destination: 'ROM', departureTime: '2023-11-06T08:00:00', arrivalTime: '2023-11-06T11:30:00', price: 120, stops: 0, duration: '2h 30m', logo: 'https://via.placeholder.com/50?text=EF' },
  // Asia
  { id: 'f3', airline: 'AsiaJet', flightNumber: 'AJ888', departure: 'SFO', destination: 'TYO', departureTime: '2023-11-05T09:00:00', arrivalTime: '2023-11-06T13:00:00', price: 890, stops: 0, duration: '11h', logo: 'https://via.placeholder.com/50?text=AJ' },
  { id: 'f5', airline: 'VietAir', flightNumber: 'VN555', departure: 'SFO', destination: 'SGN', departureTime: '2023-11-10T01:00:00', arrivalTime: '2023-11-11T06:00:00', price: 950, stops: 1, duration: '17h', logo: 'https://via.placeholder.com/50?text=VN' },
  { id: 'f6', airline: 'Emirates-Style', flightNumber: 'ES999', departure: 'DXB', destination: 'SYD', departureTime: '2023-11-12T05:00:00', arrivalTime: '2023-11-13T01:00:00', price: 1100, stops: 0, duration: '14h', logo: 'https://via.placeholder.com/50?text=ES' },
  { id: 'f7', airline: 'Qantas-Like', flightNumber: 'QL101', departure: 'SYD', destination: 'LAX', departureTime: '2023-11-15T10:00:00', arrivalTime: '2023-11-15T06:00:00', price: 1300, stops: 0, duration: '13h', logo: 'https://via.placeholder.com/50?text=QL' },
];

const REVIEWS_MOCK = [
  { id: 'r1', user: 'Alice', rating: 5, comment: 'Absolutely amazing experience!', date: '2023-09-15' },
  { id: 'r2', user: 'Bob', rating: 4, comment: 'Great, but the wifi was slow.', date: '2023-09-10' },
  { id: 'r3', user: 'Charlie', rating: 5, comment: 'Best vacation ever.', date: '2023-08-20' },
  { id: 'r4', user: 'David', rating: 5, comment: 'Staff was incredibly helpful.', date: '2023-07-22' },
];

const MOCK_HOTELS: Hotel[] = [
  // USA
  { 
    id: 'h1', 
    name: 'Grand Plaza NYC', 
    location: 'New York, USA', 
    description: 'Experience luxury in the heart of New York City. The Grand Plaza offers breathtaking views, world-class dining, and unparalleled service.',
    rating: 4.5, 
    pricePerNight: 350, 
    stars: 5, 
    amenities: ['Pool', 'Spa', 'WiFi', 'Gym', 'Bar'], 
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80'
    ],
    reviews: REVIEWS_MOCK,
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  // Indonesia
  { 
    id: 'h2', 
    name: 'Bali Seaside Resort', 
    location: 'Bali, Indonesia', 
    description: 'A tropical paradise awaits. Relax on pristine beaches, enjoy authentic Balinese cuisine, and rejuvenate your soul.',
    rating: 4.8, 
    pricePerNight: 120, 
    stars: 4, 
    amenities: ['Beach Access', 'Breakfast', 'Pool', 'Yoga'], 
    imageUrl: 'https://images.unsplash.com/photo-1571896349842-6e53ce41e8ef?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1571896349842-6e53ce41e8ef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80'
    ],
    reviews: REVIEWS_MOCK,
    coordinates: { lat: -8.4095, lng: 115.1889 }
  },
  // Vietnam
  {
    id: 'h3',
    name: 'Saigon Heritage Hotel',
    location: 'Ho Chi Minh City, Vietnam',
    description: 'Located in the heart of Saigon, this historic hotel blends colonial charm with modern luxury. Steps away from the Opera House.',
    rating: 4.6,
    pricePerNight: 85,
    stars: 4,
    amenities: ['Rooftop Bar', 'Spa', 'Concierge', 'WiFi'],
    imageUrl: 'https://images.unsplash.com/photo-1559599189-fe84dea4eb79?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1559599189-fe84dea4eb79?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1615880484746-a134be9a6ecf?auto=format&fit=crop&w=800&q=80'
    ],
    reviews: REVIEWS_MOCK,
    coordinates: { lat: 10.7769, lng: 106.7009 }
  },
  {
    id: 'h4',
    name: 'Danang Beach Retreat',
    location: 'Danang, Vietnam',
    description: 'Luxury beachfront resort with private villas and infinity pools.',
    rating: 4.9,
    pricePerNight: 200,
    stars: 5,
    amenities: ['Private Beach', 'Infinity Pool', 'Golf Course'],
    imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    images: [
       'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80'
    ],
    reviews: REVIEWS_MOCK,
    coordinates: { lat: 16.0544, lng: 108.2022 }
  },
  // France
  {
    id: 'h5',
    name: 'Le Majestic Paris',
    location: 'Paris, France',
    description: 'Steps from the Eiffel Tower, featuring classical French architecture and modern amenities.',
    rating: 4.7,
    pricePerNight: 450,
    stars: 5,
    amenities: ['City View', 'Fine Dining', 'Bar', 'Concierge'],
    imageUrl: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80'],
    reviews: REVIEWS_MOCK,
    coordinates: { lat: 48.8566, lng: 2.3522 }
  },
  // Japan
  {
    id: 'h6',
    name: 'Shinjuku Prince Hotel',
    location: 'Tokyo, Japan',
    description: 'Modern hotel located right above Seibu-Shinjuku Station. Perfect for exploring the vibrant nightlife.',
    rating: 4.4,
    pricePerNight: 180,
    stars: 4,
    amenities: ['Train Access', 'WiFi', 'Restaurants', 'Vending Machines'],
    imageUrl: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80'],
    reviews: REVIEWS_MOCK,
    coordinates: { lat: 35.6895, lng: 139.6917 }
  },
  // UAE
  {
    id: 'h7',
    name: 'The Palm Atlantis',
    location: 'Dubai, UAE',
    description: 'Iconic resort located on The Palm island. Features an underwater aquarium and waterpark.',
    rating: 4.9,
    pricePerNight: 600,
    stars: 5,
    amenities: ['Waterpark', 'Aquarium', 'Beach', 'Luxury Shopping'],
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'],
    reviews: REVIEWS_MOCK,
    coordinates: { lat: 25.1304, lng: 55.1171 }
  }
];

const MOCK_TOURS: Tour[] = [
  // Indonesia
  { 
    id: 't1', 
    name: 'Bali Island Hopper', 
    destination: 'Bali, Indonesia', 
    description: 'Explore the best of Bali in 5 days. From the cultural heart of Ubud to the stunning cliffs of Uluwatu.',
    duration: '5 Days', 
    price: 600, 
    rating: 4.7, 
    activities: ['Snorkeling', 'Hiking', 'Temples', 'Monkey Forest'], 
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1552422554-0d5ae0eb132a?auto=format&fit=crop&w=800&q=80'
    ],
    itinerary: ['Day 1: Arrival & Ubud', 'Day 2: Temple Tour', 'Day 3: Beach Day', 'Day 4: Hiking Mount Batur', 'Day 5: Departure'],
    reviews: REVIEWS_MOCK
  },
  // France
  { 
    id: 't2', 
    name: 'Paris City Break', 
    destination: 'Paris, France', 
    description: 'The ultimate romantic getaway. Visit the Eiffel Tower, Louvre, and cruise the Seine.',
    duration: '3 Days', 
    price: 400, 
    rating: 4.5, 
    activities: ['Museums', 'River Cruise', 'Wine Tasting'], 
    imageUrl: 'https://images.unsplash.com/photo-1499856871940-a09627c6dcf6?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1499856871940-a09627c6dcf6?auto=format&fit=crop&w=800&q=80'
    ],
    itinerary: ['Day 1: Eiffel Tower', 'Day 2: The Louvre', 'Day 3: Montmartre'],
    reviews: REVIEWS_MOCK
  },
  // Vietnam
  { 
    id: 't3', 
    name: 'Ha Long Bay Cruise', 
    destination: 'Ha Long, Vietnam', 
    description: 'Cruise through the emerald waters of Ha Long Bay, a UNESCO World Heritage site.',
    duration: '2 Days', 
    price: 350, 
    rating: 4.9, 
    activities: ['Kayaking', 'Cave Exploration', 'Cooking Class'], 
    imageUrl: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
    images: [
       'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
       'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80'
    ],
    itinerary: ['Day 1: Hanoi to Ha Long, Board Cruise', 'Day 2: Morning Tai Chi, Cave Visit, Return to Hanoi'],
    reviews: REVIEWS_MOCK
  },
  {
    id: 't4',
    name: 'Mekong Delta Adventure',
    destination: 'Can Tho, Vietnam',
    description: 'Discover the life on the river in the Mekong Delta. Floating markets and fruit orchards.',
    duration: '1 Day',
    price: 80,
    rating: 4.6,
    activities: ['Boat Ride', 'Fruit Tasting', 'Cycling'],
    imageUrl: 'https://images.unsplash.com/photo-1558054763-7c70c326d246?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1558054763-7c70c326d246?auto=format&fit=crop&w=800&q=80'],
    itinerary: ['Morning: Boat trip', 'Afternoon: Island visit & Lunch'],
    reviews: REVIEWS_MOCK
  },
  // Africa
  {
    id: 't5',
    name: 'Kenya Safari Experience',
    destination: 'Nairobi, Kenya',
    description: 'Witness the Big Five in their natural habitat in the Maasai Mara.',
    duration: '4 Days',
    price: 1200,
    rating: 4.8,
    activities: ['Game Drives', 'Camping', 'Cultural Visit'],
    imageUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80'],
    itinerary: ['Day 1: Arrival', 'Day 2: Full Day Game Drive', 'Day 3: Balloon Safari', 'Day 4: Departure'],
    reviews: REVIEWS_MOCK
  },
  // China
  {
    id: 't6',
    name: 'Great Wall Hike',
    destination: 'Beijing, China',
    description: 'Walk along history on the Great Wall of China and explore the Forbidden City.',
    duration: '2 Days',
    price: 300,
    rating: 4.5,
    activities: ['Hiking', 'History', 'Local Food'],
    imageUrl: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=800&q=80'],
    itinerary: ['Day 1: Forbidden City', 'Day 2: Great Wall Mutianyu'],
    reviews: REVIEWS_MOCK
  },
  // Greece
  {
    id: 't7',
    name: 'Santorini Sunset Cruise',
    destination: 'Santorini, Greece',
    description: 'Sail around the caldera and watch the world-famous sunset from Oia.',
    duration: '1 Day',
    price: 150,
    rating: 4.9,
    activities: ['Sailing', 'Swimming', 'Dinner'],
    imageUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80'],
    itinerary: ['Afternoon: Board Catamaran', 'Evening: Sunset Dinner'],
    reviews: REVIEWS_MOCK
  }
];

const MOCK_USERS: User[] = [
  { id: 'u1', name: 'John Doe', email: 'user@example.com', role: UserRole.USER, preferences: ['Beach', 'Budget'], avatar: 'https://i.pravatar.cc/150?u=u1' },
  { id: 'u2', name: 'Admin User', email: 'admin@example.com', role: UserRole.ADMIN, preferences: [], avatar: 'https://i.pravatar.cc/150?u=u2' },
];

const MOCK_BOOKINGS: Booking[] = [
  { id: 'b1', userId: 'u1', productType: ProductType.FLIGHT, productId: 'f1', date: '2023-10-01', totalPrice: 450, status: 'CONFIRMED', details: MOCK_FLIGHTS[0] },
  { id: 'b2', userId: 'u1', productType: ProductType.HOTEL, productId: 'h2', date: '2023-10-15', totalPrice: 360, status: 'CONFIRMED', details: MOCK_HOTELS[1] },
];

// --- Service Logic (Simulating Backend) ---

export const getFlights = async (query?: { from?: string; to?: string }): Promise<Flight[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let results = MOCK_FLIGHTS;
      if (query?.from) results = results.filter(f => f.departure.toLowerCase().includes(query.from!.toLowerCase()));
      if (query?.to) results = results.filter(f => f.destination.toLowerCase().includes(query.to!.toLowerCase()));
      resolve(results);
    }, 500); 
  });
};

export const getHotels = async (location?: string): Promise<Hotel[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let results = MOCK_HOTELS;
      if (location) results = results.filter(h => h.location.toLowerCase().includes(location.toLowerCase()));
      resolve(results);
    }, 500);
  });
};

export const getHotelById = async (id: string): Promise<Hotel | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(MOCK_HOTELS.find(h => h.id === id)), 300));
}

export const getTours = async (destination?: string): Promise<Tour[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let results = MOCK_TOURS;
      if (destination) results = results.filter(t => t.destination.toLowerCase().includes(destination.toLowerCase()));
      resolve(results);
    }, 500);
  });
};

export const getTourById = async (id: string): Promise<Tour | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(MOCK_TOURS.find(t => t.id === id)), 300));
}

export const loginUser = async (email: string): Promise<User | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = MOCK_USERS.find(u => u.email === email);
      resolve(user || null);
    }, 400);
  });
};

export const createBooking = async (booking: Omit<Booking, 'id' | 'status'>): Promise<Booking> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newBooking: Booking = {
        ...booking,
        id: Math.random().toString(36).substr(2, 9),
        status: 'CONFIRMED'
      };
      MOCK_BOOKINGS.push(newBooking);
      resolve(newBooking);
    }, 800);
  });
};

export const getUserBookings = async (userId: string): Promise<Booking[]> => {
  return new Promise(resolve => setTimeout(() => resolve(MOCK_BOOKINGS.filter(b => b.userId === userId)), 300));
};

export const getAllBookings = async (): Promise<Booking[]> => {
  return new Promise(resolve => setTimeout(() => resolve(MOCK_BOOKINGS), 300));
};

export const getRevenueStats = async () => {
  return new Promise(resolve => setTimeout(() => {
    resolve([
      { name: 'Flights', value: 12000 },
      { name: 'Hotels', value: 8500 },
      { name: 'Tours', value: 4300 },
    ]);
  }, 300));
};