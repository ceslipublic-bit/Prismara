import React, { useState } from 'react';
import apiServerClient from '@/lib/apiServerClient.js';
import { Button } from '@/components/ui/button';
import { Loader2, CreditCard } from 'lucide-react';
import { toast } from 'sonner';
import DonationAmountSelector from './DonationAmountSelector.jsx';

const StripeCheckout = ({ orderId, amount: initialAmount, currency, onCancel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [amount, setAmount] = useState(initialAmount ? initialAmount.toString() : '1');

  const handleCheckout = async () => {
    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount < 1) {
      toast.error('Minimum amount is $1.00');
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiServerClient.fetch('/stripe/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          orderId, 
          amount: numAmount, // Backend expects dollars, converts to cents internally
          productName: 'Support the Artist',
          currency,
          successUrl: window.location.origin + '/payment-success?session_id={CHECKOUT_SESSION_ID}',
          cancelUrl: window.location.origin + '/payment-cancel'
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to initialize Stripe checkout');
      }

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('No redirect URL received');
      }
    } catch (error) {
      console.error('Stripe checkout error:', error);
      toast.error(error.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 sm:p-8 text-center space-y-6 bg-card rounded-2xl border border-border/50 shadow-lg w-full max-w-md mx-auto">
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-2">
        <CreditCard className="w-8 h-8 sm:w-10 sm:h-10" />
      </div>
      
      <div className="space-y-3 w-full">
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-foreground">Support the Artist</h3>
        <p className="text-sm sm:text-base text-muted-foreground max-w-sm mx-auto leading-relaxed">
          Select your contribution amount. You will be redirected to Stripe's secure checkout.
        </p>
      </div>

      <div className="w-full bg-secondary/30 p-4 rounded-xl border border-border/50">
        <DonationAmountSelector amount={amount} setAmount={setAmount} />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full mt-4">
        <Button variant="outline" size="lg" className="flex-1 rounded-xl" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button 
          size="lg"
          className="flex-1 rounded-xl shadow-md hover:shadow-lg transition-all" 
          onClick={handleCheckout} 
          disabled={isLoading || Number(amount) < 1}
        >
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
          Proceed to Pay
        </Button>
      </div>
    </div>
  );
};

export default StripeCheckout;