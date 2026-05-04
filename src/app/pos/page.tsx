"use client";

import React, { useState, useEffect } from "react";
import { useAppStore } from "@/store/appStore";
import { Search, ShoppingCart, Plus, Minus, Trash2, CreditCard, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PosPage() {
  const { products, cart, searchQuery, setSearchQuery, addToCart, removeFromCart, updateQuantity, getCartTotal, clearCart, checkout } = useAppStore();
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCheckout = () => {
    const success = checkout();
    if (success) {
      alert("Checkout Successful! Stock updated.");
    }
  };

  const total = getCartTotal();
  const tax = total * 0.08; // 8% tax example
  const grandTotal = total + tax;

  if (!mounted) return null;

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden font-sans">
      
      {/* Main Product Area */}
      <div className="flex-1 flex flex-col h-[60vh] lg:h-full overflow-hidden">
        {/* Top Header */}
        <header className="h-auto py-4 lg:py-0 lg:h-20 bg-white dark:bg-slate-900 border-b dark:border-slate-800 flex flex-col lg:flex-row items-center justify-between px-4 lg:px-8 shadow-sm z-10 gap-4 lg:gap-0">
          <div className="w-full lg:w-auto flex justify-between items-center">
            <div>
              <h1 className="text-xl lg:text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Grade POS
              </h1>
              <p className="text-xs lg:text-sm text-slate-500 font-medium">Cashier: Jane Doe</p>
            </div>
            {/* Mobile links could go here, but hidden for now to keep simple */}
          </div>
          
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input 
              placeholder="Search by Name, SKU..." 
              className="pl-10 h-10 lg:h-12 bg-slate-100 dark:bg-slate-800 border-transparent focus:border-blue-500 rounded-full w-full transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="hidden lg:flex gap-3">
            <Button variant="outline" className="h-10 rounded-full font-medium" onClick={() => window.location.href='/admin'}>Dashboard</Button>
            <Button variant="outline" className="h-10 rounded-full font-medium" onClick={() => window.location.href='/'}>Home</Button>
          </div>
        </header>

        {/* Product Grid */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
            {filteredProducts.map(product => (
              <div 
                key={product.id}
                onClick={() => addToCart(product)}
                className="group bg-white dark:bg-slate-900 rounded-2xl p-3 lg:p-4 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-blue-500 dark:hover:border-blue-500 transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-square rounded-xl bg-slate-100 dark:bg-slate-800 mb-3 lg:mb-4 overflow-hidden relative">
                  <img src={product.image} alt={product.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                  {product.stock_quantity <= 5 && (
                    <div className="absolute top-2 right-2 bg-rose-500 text-white text-[10px] lg:text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                      Low Stock
                    </div>
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] lg:text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">{product.sku}</p>
                    <h3 className="font-semibold text-sm lg:text-base line-clamp-2 lg:line-clamp-1 group-hover:text-blue-600 transition-colors">{product.name}</h3>
                  </div>
                  <div className="flex items-end justify-between mt-2 lg:mt-3">
                    <span className="text-base lg:text-lg font-bold">${product.price.toFixed(2)}</span>
                    <span className="text-xs lg:text-sm font-medium text-slate-500">{product.stock_quantity} left</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Right Sidebar - Cart */}
      <div className="w-full lg:w-[400px] h-[40vh] lg:h-full bg-white dark:bg-slate-900 border-t lg:border-t-0 lg:border-l dark:border-slate-800 flex flex-col shadow-2xl z-20">
        <div className="p-4 lg:p-6 border-b dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg lg:text-xl font-bold">Current Order</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={clearCart} className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 font-medium h-8 px-3">
            Clear
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 lg:space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
              <ShoppingCart className="w-12 h-12 lg:w-16 lg:h-16 opacity-20" />
              <p className="font-medium text-base lg:text-lg text-slate-500">Cart is empty</p>
              <p className="text-xs lg:text-sm text-center max-w-[200px]">Scan a barcode or tap products to add</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.cartItemId} className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3 border border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="flex justify-between mb-2">
                  <h4 className="font-medium text-sm lg:text-base line-clamp-1 max-w-[180px] lg:max-w-[200px]">{item.name}</h4>
                  <button onClick={() => removeFromCart(item.cartItemId)} className="text-slate-400 hover:text-rose-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-blue-600">${item.price.toFixed(2)}</span>
                  <div className="flex items-center bg-white dark:bg-slate-900 rounded-lg border dark:border-slate-700 shadow-sm overflow-hidden">
                    <button 
                      onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                      className="p-1.5 lg:p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 lg:w-10 text-center font-medium text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                      className="p-1.5 lg:p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      disabled={item.quantity >= item.stock_quantity}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 lg:p-6 bg-slate-50 dark:bg-slate-900 border-t dark:border-slate-800 space-y-3 lg:space-y-4">
          <div className="space-y-1 lg:space-y-2 text-xs lg:text-sm">
            <div className="flex justify-between text-slate-500 font-medium">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-500 font-medium">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="border-t dark:border-slate-800 pt-2 flex justify-between items-center mt-2">
              <span className="text-lg lg:text-xl font-bold">Total</span>
              <span className="text-2xl lg:text-3xl font-black text-blue-600">${grandTotal.toFixed(2)}</span>
            </div>
          </div>
          
          <Button 
            className="w-full h-12 lg:h-14 text-base lg:text-lg font-bold rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-600/25 transition-all disabled:opacity-50"
            disabled={cart.length === 0}
            onClick={handleCheckout}
          >
            <CreditCard className="w-5 h-5 lg:w-6 lg:h-6 mr-2" />
            Checkout
          </Button>
        </div>
      </div>

    </div>
  );
}
