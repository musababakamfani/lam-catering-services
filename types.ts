
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: 'small-chops' | 'bakery' | 'rice' | 'soups' | 'proteins';
  priceRange: string;
  image: string;
}

export interface BookingState {
  baseMealId: string;
  proteinId: string;
  extras: string[];
  guestCount: number;
}

export interface QuoteSummary {
  basePrice: number;
  proteinPrice: number;
  extrasPrice: number;
  totalPerGuest: number;
  totalEstimate: number;
}
