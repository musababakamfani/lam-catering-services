
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: 'traditional' | 'bakery' | 'small-chops';
  price: number;
  quantity: string;
  image: string;
}

export interface BookingState {
  items: Record<string, number>; // itemId -> selected pack/unit quantity
  guestCount: number;
  eventType: string;
  deliveryDate: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
}

export interface QuoteSummary {
  itemsCost: number;
  serviceCharge: number;
  deliveryFee: number;
  totalEstimate: number;
}

