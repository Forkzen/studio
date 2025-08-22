import type { ParkingSpace } from './types';

export const parkingSpaces: ParkingSpace[] = [
  {
    id: 'ps-001',
    address: '123 Main St, San Francisco, CA',
    pricePerHour: 5.50,
    dimensions: '8ft x 16ft',
    imageUrl: 'https://images.unsplash.com/photo-1596250410216-1ac77dc208e3?q=80&w=600&h=400&fit=crop',
    imageHint: 'chicago river',
    amenities: ['Covered', 'EV Charging'],
    position: { lat: 37.7749, lng: -122.4194 },
  },
  {
    id: 'ps-002',
    address: '456 Market St, San Francisco, CA',
    pricePerHour: 4.75,
    dimensions: '9ft x 18ft',
    imageUrl: 'https://images.unsplash.com/photo-1596250410216-1ac77dc208e3?q=80&w=600&h=400&fit=crop',
    imageHint: 'chicago river',
    amenities: ['Security Camera'],
    position: { lat: 37.7937, lng: -122.3965 },
  },
  {
    id: 'ps-003',
    address: '789 Mission St, San Francisco, CA',
    pricePerHour: 6.00,
    dimensions: '8.5ft x 17ft',
    imageUrl: 'https://images.unsplash.com/photo-1596250410216-1ac77dc208e3?q=80&w=600&h=400&fit=crop',
    imageHint: 'chicago river',
    amenities: ['Covered', 'Valet'],
    position: { lat: 37.7826, lng: -122.4075 },
  },
];
