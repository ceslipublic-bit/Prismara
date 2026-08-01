import React, { useState } from 'react';
import apiServerClient from '@/lib/apiServerClient.js';
import { Button } from '@/components/ui/button';
import { Loader2, Wallet } from 'lucide-react';
import { toast } from 'sonner';

const PayPalCheckout = ({ orderId, amount, currency, onCancel }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    setIsLoading(true);
    try {
      const response = await apiServerClient.fetch('/payments/paypal/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, amount, currency })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to initialize PayPal checkout');
      }

      const data = await response.json();
      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
      } else {
        throw new Error('No redirect URL received');
      }
    } catch (error) {
      console.error('PayPal checkout error:', error);
      toast.error(error.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center space-y-6 bg-card rounded-xl border shadow-sm">
      <div className="w-16 h-16 bg-[#00457C]/10 text-[#00457C] rounded-full flex items-center justify-center">
        <Wallet className="w-8 h-8" />
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-semibold">Pay with PayPal</h3>
        <p className="text-muted-foreground max-w-sm">
          You will be redirected to PayPal to securely log in and complete your purchase.
        </p>
      </div>
      <div className="flex gap-4 w-full max-w-xs">
        <Button variant="outline" className="flex-1" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button 
          className="flex-1 bg-[#FFC439] text-[#003087] hover:bg-[#FFC439]/90 font-semibold" 
          onClick={handleCheckout} 
          disabled={isLoading}
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
          Proceed
        </Button>
      </div>
    </div>
  );
};

export default PayPalCheckout;