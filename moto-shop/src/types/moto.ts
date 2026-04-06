export interface Moto {
  id: number;
  brand: string;
  model: string;
  cc: number;
  price: number;
  image: string;
  category: "Sport" | "Naked" | "Adventure" | "Scooter";
}

export interface CartItem extends Moto {
  quantity: number; // <--- Usamos 'quantity'
}