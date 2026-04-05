export interface Moto {
  id: number;
  modelo: string;
  marca: string;
  precio: number;
  imagen: string;
  cilindrada: number;
}

export interface CartItem extends Moto {
  cantidad: number;
}