import { create } from 'zustand'
import { Moto, CartItem } from '../types/moto';

interface MotoState {
  carrito: CartItem[];
  agregarMoto: (moto: Moto) => void;
}

export const useMotoStore = create<MotoState>((set) => ({
  carrito: [],
  agregarMoto: (moto) => set((state) => {
    // Aquí TypeScript te avisará si intentas agregar algo que no sea una Moto
    const existe = state.carrito.find(item => item.id === moto.id);
    if (existe) {
      return {
        carrito: state.carrito.map(item => 
          item.id === moto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        )
      };
    }
    return { carrito: [...state.carrito, { ...moto, cantidad: 1 }] };
  }),
}));