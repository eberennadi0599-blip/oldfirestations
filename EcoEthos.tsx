import { BakeryItem, TapBeer, CafeItem, DogSubmission } from '../types';

export const bakeryItems: BakeryItem[] = [
  {
    id: 'b1',
    name: 'Pistachio & Matcha Strawberry Crown',
    description: 'Crisp laminated pastry shell filled with pistachio cream, covered in bright matcha green tea white-chocolate glaze and topped with fresh split local strawberries (visible as the iconic green strawberry pastries in our main display!).',
    price: 4.50,
    bakedAt: '06:15',
    status: 'Freshly Baked',
    allergens: ['Wheat / Gluten', 'Nuts', 'Dairy'],
    isVegan: false,
    isGlutenFree: false
  },
  {
    id: 'b2',
    name: 'Old Firehouse Glazed Bundt Cake',
    description: 'Moist buttermilk and lemon zest mini bundt cake, drenched in a thick warm vanilla-bean royal sugar glaze that cascades down the sides (the beautiful glazed ring cakes sitting proudly in the lower left of our cabinet).',
    price: 3.90,
    bakedAt: '06:45',
    status: 'Selling Fast',
    allergens: ['Wheat / Gluten', 'Eggs', 'Dairy'],
    isVegan: false,
    isGlutenFree: false
  },
  {
    id: 'b3',
    name: 'Heirloom Forest Berry Custard Danish',
    description: 'Flaky 256-layer butter pastry basket, baked with house-made Madagascan vanilla pod custard and loaded with fresh wild blueberries and ripe strawberries.',
    price: 4.20,
    bakedAt: '06:30',
    status: 'Freshly Baked',
    allergens: ['Wheat / Gluten', 'Dairy', 'Eggs'],
    isVegan: false,
    isGlutenFree: false
  },
  {
    id: 'b4',
    name: 'Peel Park Chocolate Fudge Slab',
    description: 'Rich, ultra-dense Belgian dark chocolate brownie block, topped with a delicate flaky sugar crust and sea salt. Baked to a perfect rich fudgy center (sitting in the lower-left corner of the counter).',
    price: 3.50,
    bakedAt: '07:00',
    status: 'Selling Fast',
    allergens: ['Wheat / Gluten', 'Dairy', 'Eggs'],
    isVegan: false,
    isGlutenFree: false
  },
  {
    id: 'b5',
    name: 'Sugar-Dusted Apricot & Almond Frangipane',
    description: 'Crisp organic oat tart crust layered with soft sweet almond cream, caramelized apricot halves, finished with a heavy dusting of snowy powdered sugar.',
    price: 4.10,
    bakedAt: '07:15',
    status: 'Freshly Baked',
    allergens: ['Nuts', 'Wheat / Gluten'],
    isVegan: false,
    isGlutenFree: true
  },
  {
    id: 'b6',
    name: 'Rainbow Speckled Smarties Cookie',
    description: 'Giant chewy brown-butter cookie loaded with premium chocolate chunks and splattered with crunchy, colorful rainbow M&Ms (visible on the left tier of the display cabinet).',
    price: 3.20,
    bakedAt: '08:00',
    status: 'Selling Fast',
    allergens: ['Wheat / Gluten', 'Dairy', 'Soy'],
    isVegan: false,
    isGlutenFree: false
  }
];

export const tapBeers: TapBeer[] = [
  {
    id: 't1',
    name: 'Siren 999 West Coast IPA',
    style: 'West Coast IPA',
    abv: 6.2,
    description: 'Bold, copper-toned IPA paying homage to our firehouse heritage. Infused with massive amounts of Centennial and Citra hops leading to structured pine and citrus notes.',
    pricePint: 5.60,
    tasteNotes: ['Resinous Pine', 'Grapefruit Zest', 'Crisp Bitter Finish'],
    status: 'Freshly Tapped'
  },
  {
    id: 't2',
    name: 'Lark Hill Session Pale',
    style: 'Session Pale Ale',
    abv: 4.1,
    description: 'Our most popular, easy-drinking pale ale brewed on-site. Low ABV but packed with stonefruit aromas and a beautifully soft pillowy finish.',
    pricePint: 4.90,
    tasteNotes: ['White Peach', 'Elderflower', 'Smooth Oat Texture'],
    status: 'Mid Keg'
  },
  {
    id: 't3',
    name: 'Engine House Nitro Stout',
    style: 'Dry Irish Stout (Nitro)',
    abv: 4.5,
    description: 'Velvety smooth nitro stout poured straight from our cold cellar. Roasted barley layers deliver espresso bitterness nicely rounded with creamy dark chocolate notes.',
    pricePint: 5.20,
    tasteNotes: ['Dark Espresso', 'Cacao Nibs', 'Creamy Nitro Head'],
    status: 'Mid Keg'
  },
  {
    id: 't4',
    name: 'Salford Common Sour',
    style: 'Raspberry Gose',
    abv: 3.8,
    description: 'Light, tart, and deeply refreshing sour beer brewed with freshly crushed local raspberries and a trace of pink Himalayan sea salt.',
    pricePint: 5.40,
    tasteNotes: ['Vibrant Raspberry', 'Lactic Zing', 'Subtle Salty Crispness'],
    status: 'Down to the Last Drop'
  }
];

export const cafeItems: CafeItem[] = [
  {
    id: 'c1',
    name: 'The Firestation Breakfast Roll',
    category: 'Breakfast',
    description: 'Cured outdoor-reared bacon, premium local sage sausage, and a soft-egg yolk in our fresh brioche roll, served with house-smoked brown sauce.',
    price: 7.50,
    isVegetarian: false,
    isVegan: false
  },
  {
    id: 'c2',
    name: 'Salford Smashed Avocado',
    category: 'Breakfast',
    description: 'Zesty crushed Haas avocado, home-made chili oil, micro coriander, and toasted pumpkin seeds on a thick toasted slice of our House Sourdough.',
    price: 8.20,
    isVegetarian: true,
    isVegan: true
  },
  {
    id: 'c3',
    name: 'Lark Hill Beer-Cheese Toastie',
    category: 'Lunch',
    description: 'The ultimate molten toastie. Mature cheddar blended with Lark Hill Beer slurry, dijon mustard, and caramelized leeks between crispy sourdough sourdough slices.',
    price: 6.90,
    isVegetarian: true,
    isVegan: false
  },
  {
    id: 'c4',
    name: 'Warm Roasted Roots & Hummus Plate',
    category: 'Lunch',
    description: 'Spiced maple carrots, honey roasted beets, artisan sunflower seed tahini hummus, loaded herbs, and toasted seeds served with flatbread.',
    price: 8.50,
    isVegetarian: true,
    isVegan: true
  },
  {
    id: 'c5',
    name: 'Specialty Flat White',
    category: 'Specialty Coffee',
    description: 'Double shot of our carbon-neutral specialty roast from Salford Roasters, combined with velvety microfoamed organic milk or oat beverage.',
    price: 3.40,
    isVegetarian: true,
    isVegan: true
  },
  {
    id: 'c6',
    name: 'Locally Sourced Herbal Teas',
    category: 'Drinks',
    description: 'Ethically sourced full-leaf botanical brews in compostable pyramids (Chamomille, Peppermint, Traditional Earl Grey).',
    price: 2.80,
    isVegetarian: true,
    isVegan: true
  }
];

export const initialDogs: DogSubmission[] = [
  {
    id: 'd1',
    name: 'Barnaby',
    breed: 'Golden Retriever',
    favoriteSpot: 'The Old Engine Bay (near the warmth of the fires)',
    photoUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: 'd2',
    name: 'Pippa',
    breed: 'French Bulldog',
    favoriteSpot: 'Under the bakery counter waiting for breadcrumbs',
    photoUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: 'd3',
    name: 'Winston',
    breed: 'Greyhound',
    favoriteSpot: 'The Sun Terrace (catching solar rays)',
    photoUrl: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=400&h=400'
  }
];
