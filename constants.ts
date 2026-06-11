import { MenuItem } from './types';

export const COLORS = {
  rose: '#D81B60',
  blush: '#FFF0F3',
  softPink: '#FCE4EC',
  gold: '#DAA520',
  charcoal: '#2D2D2D'
};

export const MENU_ITEMS: MenuItem[] = [
  // Traditional Treats
  {
    id: 'chin-chin',
    name: 'Gourmet Crunchy Chin Chin',
    description: 'Classic crunchy, golden pastry bites spiced with premium sweet nutmeg and pure vanilla bean, fried to a delicate snap.',
    category: 'traditional',
    price: 5000,
    quantity: '1 Mudu',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'alakaki',
    name: 'Artisanal Alakaki (Alaki)',
    description: 'Traditional honey-infused fried pastries, wonderfully crispy on the outside with a dense, mouthwatering sweet center.',
    category: 'traditional',
    price: 3000,
    quantity: 'Pack of 10',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dublan',
    name: 'Glazed Dublan treats',
    description: 'Melt-in-your-mouth pastry treats soaked in deep cardamom and ginger-infused wild honey syrup.',
    category: 'traditional',
    price: 3000,
    quantity: 'Pack of 10',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tsatsafa',
    name: 'Intricate Lace Tsatsafa',
    description: 'Crisp and artistic traditional lacy dessert webs, fried painstakingly with premium local sweet flour.',
    category: 'traditional',
    price: 2500,
    quantity: 'Pack of 10',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ridi-kantu',
    name: 'Caramelized Ridi Kantu Blocks',
    description: 'Nutty toasted sesame seeds encysted in a beautiful golden brown brittle made from wild sugar cane extract and honey.',
    category: 'traditional',
    price: 2500,
    quantity: 'Pack of 10',
    image: '/src/assets/images/ridi_kantu_1781215977896.jpg'
  },
  {
    id: 'kwakume-ti',
    name: 'Crispy Kwakume Ti Twists',
    description: 'Crunchy traditional twisted dough crispies carrying a profound butter-almond flavor with a flawless bake.',
    category: 'traditional',
    price: 2500,
    quantity: 'Pack of 10',
    image: 'https://images.unsplash.com/photo-1583598144211-197eeae9b99e?auto=format&fit=crop&q=80&w=800'
  },

  // The Bakery
  {
    id: 'doughnut',
    name: 'Soft Glazed Doughnuts',
    description: 'Heavenly light, cloud-like yeast doughnuts fried to a soft golden ring and lightly dusted with cane icing sugar.',
    category: 'bakery',
    price: 3000,
    quantity: 'Pack of 10',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cake-butter',
    name: 'Zesty Butter Cake (Slices)',
    description: 'Extremely rich butter cake loaded with natural citrus zest, high-yield butter, and pure cane sweetness, beautifully pre-sliced.',
    category: 'bakery',
    price: 3500,
    quantity: 'Pack of 10',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cake-chocolate',
    name: 'Moist Double Chocolate Cake',
    description: 'Decadent cocoa sponge squares lathered in glossy hot chocolate fudge, crafted as dense snack shares.',
    category: 'bakery',
    price: 3500,
    quantity: 'Pack of 10',
    image: 'https://images.unsplash.com/photo-1605697040407-a37f59d47916?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'meat-pie',
    name: 'Signature Flaky Meat Pie',
    description: 'Premium flaky pastry stuffed with perfectly moist seasoned minced beef, organic potato blocks, and carrot cubes.',
    category: 'bakery',
    price: 900,
    quantity: 'Each',
    image: 'https://images.unsplash.com/photo-1621510456681-23a016df2424?auto=format&fit=crop&q=80&w=800'
  },

  // Small Chops
  {
    id: 'samosa',
    name: 'Crispy Samosa Platter',
    description: 'Warm crispy envelopes bursting with peppery minced beef, fresh green peas, and local aromatic spice blends.',
    category: 'small-chops',
    price: 3500,
    quantity: 'Pack of 10',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb1d745?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'spring-roll',
    name: 'Savory Vegetable Spring Rolls',
    description: 'Paper-thin crunchy pastries filled with wok-seared cabbage, sweet bell peppers, and scallions.',
    category: 'small-chops',
    price: 3500,
    quantity: 'Pack of 10',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'puff-puff',
    name: 'Golden Classic Puff Puff',
    description: 'Traditional airy sweet yeast balls deep fried until dark golden. Extra spongy, moist, and delightfully sweet.',
    category: 'small-chops',
    price: 1500,
    quantity: 'Pack of 10',
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=800'
  }
];
