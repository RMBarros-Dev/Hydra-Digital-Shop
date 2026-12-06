import { createContext, useContext } from 'react';
import type { Game } from '../data/mockGames';

export type CartItem = {
  game: Game;
  quantity: number;
  key?: string;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (game: Game, qty?: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
  checkout: () => { success: boolean; purchased: CartItem[] };
};

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
