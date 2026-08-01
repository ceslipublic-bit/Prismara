import React, { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart as ShoppingCartIcon, X, Minus, Plus } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { initializeCheckout } from '@/api/EcommerceApi';
import { useToast } from '@/hooks/use-toast';

const ShoppingCart = ({ isCartOpen, setIsCartOpen }) => {
  const { toast } = useToast();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  const handleCheckout = useCallback(async () => {
    if (cartItems.length === 0) {
      toast({
        title: 'Archive empty',
        description: 'Select artifacts before proceeding.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const items = cartItems.map(item => ({
        variant_id: item.variant.id,
        quantity: item.quantity,
      }));

      const successUrl = `${window.location.origin}/success`;
      const cancelUrl = window.location.href;

      const { url } = await initializeCheckout({ items, successUrl, cancelUrl });

      clearCart();
      window.location.href = url;
    } catch (error) {
      toast({
        title: 'Connection interrupted',
        description: 'Unable to initialize transfer. Please try again.',
        variant: 'destructive',
      });
    }
  }, [cartItems, clearCart, toast]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          onClick={() => setIsCartOpen(false)}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="absolute right-0 top-0 h-full w-full max-w-md bg-card border-l border-white/5 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-8 border-b border-white/5">
              <h2 className="text-xl font-serif tracking-widest text-foreground">COLLECTION</h2>
              <button 
                onClick={() => setIsCartOpen(false)} 
                className="text-muted-foreground hover:text-primary transition-luxury p-2"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-grow p-8 overflow-y-auto space-y-6">
              {cartItems.length === 0 ? (
                <div className="text-center text-muted-foreground h-full flex flex-col items-center justify-center opacity-50">
                  <ShoppingCartIcon size={40} className="mb-6 font-light" />
                  <p className="font-serif italic tracking-wide text-lg">Your collection is empty.</p>
                </div>
              ) : (
                cartItems.map(item => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={item.variant.id} 
                    className="flex gap-6 pb-6 border-b border-white/5 last:border-0 group"
                  >
                    <div className="relative w-24 h-32 rounded-md overflow-hidden shrink-0">
                      <img src={item.product.image} alt={item.product.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-luxury" />
                    </div>
                    
                    <div className="flex flex-col flex-grow py-1">
                      <h3 className="font-serif text-lg text-foreground mb-1 group-hover:text-primary transition-luxury">{item.product.title}</h3>
                      <p className="text-xs text-muted-foreground tracking-wider uppercase mb-3">{item.variant.title}</p>
                      <p className="text-sm text-primary font-medium mt-auto">
                        {item.variant.sale_price_formatted || item.variant.price_formatted}
                      </p>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-4 text-muted-foreground text-sm">
                          <button onClick={() => updateQuantity(item.variant.id, Math.max(1, item.quantity - 1))} className="hover:text-foreground transition-luxury"><Minus size={14}/></button>
                          <span className="w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.variant.id, item.quantity + 1)} className="hover:text-foreground transition-luxury"><Plus size={14}/></button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.variant.id)} 
                          className="text-[10px] tracking-widest uppercase text-muted-foreground hover:text-accent transition-luxury"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
            
            {cartItems.length > 0 && (
              <div className="p-8 border-t border-white/5 bg-background/50">
                <div className="flex justify-between items-end mb-8">
                  <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Total Value</span>
                  <span className="text-3xl font-serif text-foreground">{getCartTotal()}</span>
                </div>
                <Button onClick={handleCheckout} className="w-full h-14 bg-primary text-primary-foreground font-medium tracking-widest uppercase text-sm hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-luxury">
                  Acquire Artifacts
                </Button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ShoppingCart;