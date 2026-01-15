
import { MenuItem } from './types';

export const COLORS = {
  rose: '#D81B60',
  blush: '#FFF0F3',
  softPink: '#FCE4EC',
  gold: '#DAA520',
  charcoal: '#2D2D2D'
};

export const MENU_ITEMS: MenuItem[] = [
  // Rice Dishes
  {
    id: 'rice-jollof',
    name: 'Authentic Party Jollof Rice',
    description: 'The legendary smoky Nigerian Party Jollof, parboiled to perfection with our secret blend of peppers, onions, and rich tomatoes.',
    category: 'rice',
    priceRange: 'Premium',
    image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'rice-coconut',
    name: 'Rich Coconut Rice',
    description: 'Fragrant long-grain rice infused with fresh coconut milk, garnished with shrimp and colorful vegetables for a tropical delight.',
    category: 'rice',
    priceRange: 'Mid-Tier',
    image: 'https://images.unsplash.com/photo-1512058560366-cd2429598860?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'rice-fried',
    name: 'Special Fried Rice',
    description: 'A vibrant stir-fry of rice, liver chunks, kidney beans, sweet corn, and garden peas, seasoned with authentic Nigerian spices.',
    category: 'rice',
    priceRange: 'Mid-Tier',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800'
  },
  // Small Chops
  {
    id: 'chops-classic',
    name: 'Classic Small Chops Platter',
    description: 'The ultimate party starter: Crispy Samosas, Spring Rolls, spicy Peppered Gizzard, fluffy Puff-Puff, sweet Mosa, and golden Battered Fish.',
    category: 'small-chops',
    priceRange: 'Variable',
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=800'
  },
  // Bakery
  {
    id: 'bakery-cakes',
    name: 'Bespoke Celebration Cakes',
    description: 'Moist, artisanal cakes designed for your special moments. From velvety vanilla to rich chocolate and traditional fruit cakes.',
    category: 'bakery',
    priceRange: 'Bespoke',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bakery-pies',
    name: 'Signature Meat & Chicken Pies',
    description: 'Buttery, flaky crusts filled with seasoned minced beef or tender chicken and vegetable medley. A true bakery classic.',
    category: 'bakery',
    priceRange: 'Value',
    image: 'https://images.unsplash.com/photo-1621510456681-23a016df2424?auto=format&fit=crop&q=80&w=800'
  },
  // Native Soups
  {
    id: 'soup-egusi',
    name: 'Melon (Egusi) Soup',
    description: 'Rich ground melon seeds cooked with spinach, palm oil, and various seasonings. Served best with Pounded Yam or Eba.',
    category: 'soups',
    priceRange: 'Mid-Tier',
    image: 'https://images.unsplash.com/photo-1590132800692-068307409240?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'soup-efo',
    name: 'Efo Riro (Vegetable Soup)',
    description: 'A savory Yoruba spinach stew cooked with locust beans, dried fish, and stockfish for an intense depth of flavor.',
    category: 'soups',
    priceRange: 'Premium',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb1d745?auto=format&fit=crop&q=80&w=800'
  },
  // Proteins
  {
    id: 'protein-chicken',
    name: 'Grilled Herb Chicken',
    description: 'Succulent chicken quarters marinated in our signature herb blend and flame-grilled to perfection.',
    category: 'proteins',
    priceRange: 'Standard',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'protein-beef',
    name: 'Peppered Beef Chunks',
    description: 'Tender cubes of beef, deep-fried and tossed in a fiery, spicy ata-dindin sauce.',
    category: 'proteins',
    priceRange: 'Standard',
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=800'
  }
];

export const PRICING_MAP: Record<string, number> = {
  'rice-jollof': 2500,
  'rice-coconut': 2200,
  'rice-fried': 2200,
  'soup-egusi': 3000,
  'soup-efo': 3200,
  'protein-chicken': 1500,
  'protein-beef': 1800,
  'chops-classic': 1200,
  'bakery-pies': 800,
  'bakery-cakes': 5000, // base price per slice-equivalent
};
