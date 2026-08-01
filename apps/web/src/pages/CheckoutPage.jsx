import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '@/hooks/useCart.jsx';
import pb from '@/lib/pocketbaseClient.js';
import StripeCheckout from '@/components/StripeCheckout.jsx';
import DonateButton from '@/components/DonateButton.jsx';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatCurrency } from '@/api/EcommerceApi.js';
import { ArrowLeft, ShieldCheck, Loader2, Lock } from 'lucide-react';
import { toast } from 'sonner';

const CheckoutPage = () => {
  const { cartItems, getCartTotal } = useCart();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);

  const totalAmount = getCartTotal() / 100; // Convert cents to standard unit
  const currency = 'usd';

  useEffect(() => {
    if (cartItems.length === 0 && !order) {
      toast.error('Your cart is empty');
      navigate('/store');
    }
  }, [cartItems, navigate, order]);

  const handleProceedToPayment = async () => {
    if (!pb.authStore.isValid) {
      toast.error('Please log in to complete your purchase');
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }

    setIsCreatingOrder(true);
    try {
      const newOrder = await pb.collection('orders').create({
        user_id: pb.authStore.model.id,
        total_amount: totalAmount,
        currency: currency,
        status: 'pending'
      }, { $autoCancel: false });

      setOrder(newOrder);
    } catch (error) {
      console.error('Failed to create order:', error);
      toast.error('Could not initialize checkout. Please try again.');
    } finally {
      setIsCreatingOrder(false);
    }
  };

  const handleCancelPayment = () => {
    setOrder(null);
  };

  if (cartItems.length === 0 && !order) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 md:py-20 min-h-[80vh]">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4 -ml-4 text-muted-foreground hover:text-foreground">
          <Link to="/store">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Store
          </Link>
        </Button>
        <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-foreground">Secure Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Main Checkout Area */}
        <div className="lg:col-span-2 space-y-8">
          {!order ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-card border border-border/50 p-8 rounded-2xl shadow-sm text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-foreground">Ready to Complete Your Order?</h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Your purchase supports the artists directly. All payments are securely processed via Stripe.
                </p>
                <div className="pt-6">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto text-lg px-10 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
                    onClick={handleProceedToPayment}
                    disabled={isCreatingOrder}
                  >
                    {isCreatingOrder ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                    Checkout with Card
                  </Button>
                </div>
              </div>

              <div className="text-center pt-8 border-t border-border/50">
                <p className="text-sm text-muted-foreground mb-4">Would you rather support with Crypto?</p>
                <DonateButton variant="outline" className="w-full sm:w-auto py-5" />
              </div>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
              <StripeCheckout 
                orderId={order.id} 
                amount={totalAmount} 
                currency={currency}
                onCancel={handleCancelPayment} 
              />
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-24 bg-card shadow-lg border-border/50 rounded-2xl">
            <h3 className="font-serif font-bold text-xl mb-6 border-b border-border/50 pb-4">Order Summary</h3>
            
            <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto custom-scrollbar pr-2">
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.variant?.id || 'base'}`} className="flex gap-4">
                  <div className="w-16 h-16 rounded-xl bg-secondary border border-border overflow-hidden shrink-0 shadow-sm">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">No img</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0 py-1">
                    <p className="text-sm font-semibold text-foreground truncate">{item.name}</p>
                    {item.variant && <p className="text-xs text-muted-foreground mt-0.5">{item.variant.name}</p>}
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs font-medium text-muted-foreground bg-secondary px-2 py-0.5 rounded-md">Qty: {item.quantity}</span>
                      <span className="text-sm font-bold text-foreground">{formatCurrency(item.price * item.quantity, { code: currency })}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-4 border-t border-border/50">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium text-foreground">{formatCurrency(getCartTotal(), { code: currency })}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Taxes & Fees</span>
                <span className="font-medium text-foreground">Calculated at next step</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-4 border-t border-border/50 text-foreground">
                <span>Total</span>
                <span className="text-primary">{formatCurrency(getCartTotal(), { code: currency })}</span>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-xs font-medium text-muted-foreground bg-secondary/50 p-3 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span>Secure, encrypted transaction</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;