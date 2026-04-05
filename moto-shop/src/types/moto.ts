export interface Moto {
  id: number;
  brand: string;
  model: string;
  cc: number;        // Cilindrada
  price: number;
  image: string;
  category: 'Sport' | 'Naked' | 'Adventure' | 'Scooter'; // Categorías fijas
}

export interface CartItem extends Moto {
  quantity: number;
}