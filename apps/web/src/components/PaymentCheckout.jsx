import React, { useState, useEffect } from 'react';
import StripeCheckout from './StripeCheckout.jsx';
import PayPalCheckout from './PayPalCheckout.jsx';
import BankWireInstructions from './BankWireInstructions.jsx';
import CryptoInstructions from './CryptoInstructions.jsx';
import apiServerClient from '@/lib/apiServerClient.js';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const PaymentCheckout = ({ order, method, onCancel }) => {
  const [manualInstructions, setManualInstructions] = useState(null);
  const [paymentId, setPaymentId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchManualInstructions = async () => {
      if (method.type !== 'manual') return;
      
      setIsLoading(true);
      try {
        const endpoint = method.code === 'bank_wire' 
          ? '/payments/bank-wire/create' 
          : '/payments/crypto/create';

        const response = await apiServerClient.fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId: order.id,
            amount: order.total_amount,
            currency: order.currency
          })
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to generate payment instructions');
        }

        const data = await response.json();
        setPaymentId(data.paymentId);
        setManualInstructions(data.instructions);
      } catch (error) {
        console.error('Error fetching instructions:', error);
        toast.error(error.message);
        onCancel();
      } finally {
        setIsLoading(false);
      }
    };

    fetchManualInstructions();
  }, [method, order, onCancel]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-4 bg-card rounded-xl border">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="text-muted-foreground">Generating secure payment details...</p>
      </div>
    );
  }

  switch (method.code) {
    case 'stripe':
      return (
        <StripeCheckout 
          orderId={order.id} 
          amount={order.total_amount} 
          currency={order.currency} 
          onCancel={onCancel} 
        />
      );
    case 'paypal':
      return (
        <PayPalCheckout 
          orderId={order.id} 
          amount={order.total_amount} 
          currency={order.currency} 
          onCancel={onCancel} 
        />
      );
    case 'bank_wire':
      return manualInstructions ? (
        <BankWireInstructions 
          paymentId={paymentId}
          orderId={order.id}
          amount={order.total_amount}
          currency={order.currency}
          instructions={manualInstructions}
          onCancel={onCancel}
        />
      ) : null;
    case 'crypto':
      return manualInstructions ? (
        <CryptoInstructions 
          paymentId={paymentId}
          orderId={order.id}
          amount={order.total_amount}
          currency={order.currency}
          instructions={manualInstructions}
          onCancel={onCancel}
        />
      ) : null;
    default:
      return (
        <div className="p-6 text-center text-destructive bg-destructive/10 rounded-xl">
          Unsupported payment method selected.
        </div>
      );
  }
};

export default PaymentCheckout;