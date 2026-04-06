import { create } from 'zustand'
import { Moto, CartItem } from '../types/moto';

interface MotoState {
  carrito: CartItem[];
  agregarMoto: (moto: Moto) => void;
}

export const useMotoStore = create<MotoState>((set) => ({
  carrito: [],
  agregarMoto: (moto) => set((state) => {
    const existe = state.carrito.find(item => item.id === moto.id);
    
    if (existe) {
      return {
        carrito: state.carrito.map(item => 
          item.id === moto.id 
            ? { ...item, quantity: item.quantity + 1 } // <--- corregido
            : item
        )
      };
    }
    
    // Aquí también: la moto inicial entra con 'quantity: 1'
    return { 
      carrito: [...state.carrito, { ...moto, quantity: 1 }] 
    };
  }),
}));