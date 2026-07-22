export interface Room {
  id: string;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  pricePerNight: number;
  size: number; // in sqm
  capacityAdults: number;
  capacityChildren: number;
  viewEn: string;
  viewAr: string;
  bedEn: string;
  bedAr: string;
  image: string;
  amenitiesEn: string[];
  amenitiesAr: string[];
  featured: boolean;
}

export interface AddOn {
  id: string;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  price: number;
  perPerson: boolean;
}

export interface Booking {
  id: string; // AMZ-2026-XXXX
  room: Room;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  guests: {
    adults: number;
    children: number;
  };
  guestDetails: {
    fullName: string;
    email: string;
    phone: string;
    specialRequests: string;
  };
  addOns: string[]; // AddOn IDs selected
  nights: number;
  roomTotal: number;
  addOnsTotal: number;
  feesAndTaxes: {
    municipalityFee: number; // 7%
    serviceCharge: number; // 10%
    tourismDirham: number; // AED 20 per night
    vat: number; // 5%
  };
  grandTotal: number;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export type Language = 'en' | 'ar';
