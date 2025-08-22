export interface ParkingSpace {
  id: string;
  address: string;
  pricePerHour: number;
  dimensions: string;
  imageUrl: string;
  imageHint: string;
  amenities: string[];
  position: {
    lat: number;
    lng: number;
  };
}
