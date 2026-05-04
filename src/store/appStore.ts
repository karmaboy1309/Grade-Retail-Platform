import { create } from 'zustand';

// Shared interfaces
export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock_quantity: number;
  low_stock_threshold: number;
  category: string;
  image: string;
}

export interface CartItem extends Product {
  cartItemId: string;
  quantity: number;
  discount: number;
}

export interface Order {
  id: string;
  date: string;
  totalAmount: number;
  items: number;
}

interface AppState {
  // Inventory
  products: Product[];
  
  // POS
  cart: CartItem[];
  searchQuery: string;
  
  // Admin Analytics
  orders: Order[];
  grossSales: number;
  itemsSold: number;
  
  // Actions
  setSearchQuery: (query: string) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  checkout: () => boolean;
}

const INITIAL_PRODUCTS: Product[] = [
  { id: "1", name: "Wireless Headphones", sku: "WH-100", price: 129.99, stock_quantity: 15, low_stock_threshold: 5, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" },
  { id: "2", name: "Mechanical Keyboard", sku: "MK-200", price: 149.50, stock_quantity: 8, low_stock_threshold: 5, category: "Electronics", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80" },
  { id: "3", name: "Ergonomic Mouse", sku: "EM-300", price: 79.99, stock_quantity: 2, low_stock_threshold: 5, category: "Electronics", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80" },
  { id: "4", name: "USB-C Hub", sku: "UH-400", price: 45.00, stock_quantity: 40, low_stock_threshold: 10, category: "Accessories", image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&q=80" },
  { id: "5", name: "4K Monitor", sku: "MO-500", price: 349.99, stock_quantity: 5, low_stock_threshold: 5, category: "Electronics", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80" },
  { id: "6", name: "Desk Mat", sku: "DM-600", price: 29.99, stock_quantity: 25, low_stock_threshold: 10, category: "Accessories", image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&q=80" },
];

export const useAppStore = create<AppState>((set, get) => ({
  products: INITIAL_PRODUCTS,
  cart: [],
  searchQuery: '',
  orders: [],
  grossSales: 2459.50, // Starting with dummy historical data
  itemsSold: 128,

  setSearchQuery: (query) => set({ searchQuery: query }),
  
  addToCart: (product, quantity = 1) => {
    set((state) => {
      const existingItemIndex = state.cart.findIndex(item => item.id === product.id);
      
      if (existingItemIndex >= 0) {
        const newCart = [...state.cart];
        const item = newCart[existingItemIndex];
        const newQuantity = item.quantity + quantity;
        
        if (newQuantity <= item.stock_quantity) {
          item.quantity = newQuantity;
        } else {
          item.quantity = item.stock_quantity;
        }
        return { cart: newCart };
      } else {
        return {
          cart: [...state.cart, {
            ...product,
            cartItemId: Math.random().toString(36).substring(2, 9),
            quantity: Math.min(quantity, product.stock_quantity),
            discount: 0
          }]
        };
      }
    });
  },
  
  removeFromCart: (cartItemId) => {
    set((state) => ({
      cart: state.cart.filter(item => item.cartItemId !== cartItemId)
    }));
  },
  
  updateQuantity: (cartItemId, quantity) => {
    set((state) => ({
      cart: state.cart.map(item => {
        if (item.cartItemId === cartItemId) {
          return { ...item, quantity: Math.min(Math.max(1, quantity), item.stock_quantity) };
        }
        return item;
      })
    }));
  },
  
  clearCart: () => set({ cart: [] }),
  
  getCartTotal: () => {
    return get().cart.reduce((total, item) => {
      return total + ((item.price - item.discount) * item.quantity);
    }, 0);
  },

  checkout: () => {
    const { cart, products, grossSales, itemsSold, orders } = get();
    if (cart.length === 0) return false;

    const total = get().getCartTotal();
    const grandTotal = total * 1.08; // 8% tax
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Decrement stock quantities in the global inventory
    const updatedProducts = products.map(p => {
      const cartItem = cart.find(c => c.id === p.id);
      if (cartItem) {
        return { ...p, stock_quantity: p.stock_quantity - cartItem.quantity };
      }
      return p;
    });

    // Create a new order record
    const newOrder: Order = {
      id: "ORD-" + Math.floor(Math.random() * 10000),
      date: new Date().toISOString(),
      totalAmount: grandTotal,
      items: totalItems
    };

    set({
      products: updatedProducts,
      orders: [newOrder, ...orders],
      grossSales: grossSales + grandTotal,
      itemsSold: itemsSold + totalItems,
      cart: [] // Clear cart after successful checkout
    });

    return true;
  }
}));
