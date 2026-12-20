export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // euros
  category: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  quartier: string;
  address: string;
  pitch: string;
  color: string; // accent hex for the restaurant's card/header
  pickupMinutes: number;
  rushMode: boolean;
  dietary: string[];
  menu: MenuItem[];
}

export function effectivePickupMinutes(r: Pick<Restaurant, "pickupMinutes" | "rushMode">) {
  return r.rushMode ? r.pickupMinutes + 15 : r.pickupMinutes;
}

export const QUARTIERS = [
  "Vieux Lyon",
  "Presqu'île",
  "Croix-Rousse",
  "Part-Dieu",
  "Guillotière",
] as const;

export const CUISINES = [
  "Bouchon lyonnais",
  "Italien",
  "Street food",
  "Végétarien",
  "Pâtisserie",
] as const;

export const DIETARY_TAGS = ["Halal", "Végétarien", "Vegan", "Sans gluten"] as const;
