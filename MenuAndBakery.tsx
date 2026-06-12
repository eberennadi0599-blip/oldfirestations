export interface BakeryItem {
  id: string;
  name: string;
  description: string;
  price: number;
  bakedAt: string; // e.g. "06:30"
  status: 'Freshly Baked' | 'Selling Fast' | 'Sold Out';
  allergens: string[];
  isVegan: boolean;
  isGlutenFree: boolean;
}

export interface TapBeer {
  id: string;
  name: string;
  style: string;
  abv: number;
  description: string;
  pricePint: number;
  tasteNotes: string[];
  status: 'Freshly Tapped' | 'Mid Keg' | 'Down to the Last Drop';
}

export interface CafeItem {
  id: string;
  name: string;
  category: 'Breakfast' | 'Lunch' | 'Specialty Coffee' | 'Drinks';
  description: string;
  price: number;
  isVegetarian: boolean;
  isVegan: boolean;
}

export interface DogSubmission {
  id: string;
  name: string;
  breed: string;
  favoriteSpot: string;
  photoUrl: string;
}

export interface SustainabilityMetric {
  title: string;
  value: string;
  description: string;
  iconName: string;
}
