import React, { useEffect, useState } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CreditCard, Building2, Bitcoin, Wallet } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const getMethodIcon = (code) => {
  switch (code.toLowerCase()) {
    case 'stripe': return <CreditCard className="w-6 h-6" />;
    case 'paypal': return <Wallet className="w-6 h-6" />;
    case 'bank_wire': return <Building2 className="w-6 h-6" />;
    case 'crypto': return <Bitcoin className="w-6 h-6" />;
    default: return <CreditCard className="w-6 h-6" />;
  }
};

const PaymentMethodSelector = ({ selectedMethod, onSelect }) => {
  const [methods, setMethods] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMethods = async () => {
      try {
        const records = await pb.collection('payment_methods').getList(1, 50, {
          filter: 'enabled=true',
          $autoCancel: false
        });
        setMethods(records.items);
      } catch (err) {
        console.error('Failed to fetch payment methods:', err);
        setError('Could not load payment methods. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMethods();
  }, []);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map(i => (
          <Skeleton key={i} className="h-24 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (error) {
    return <div className="text-destructive text-sm p-4 bg-destructive/10 rounded-lg">{error}</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {methods.map((method) => {
        const isSelected = selectedMethod?.id === method.id;
        let config = {};
        try {
          config = method.config_json ? JSON.parse(method.config_json) : {};
        } catch (e) {
          // ignore parse error
        }

        return (
          <Card 
            key={method.id}
            className={`relative overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-md ${
              isSelected 
                ? 'ring-2 ring-primary border-transparent bg-primary/5' 
                : 'hover:border-primary/50'
            }`}
            onClick={() => onSelect(method)}
          >
            <div className="p-5 flex items-start gap-4">
              <div className={`p-3 rounded-xl ${
                method.type === 'hosted' 
                  ? 'bg-[hsl(var(--payment-primary)/0.1)] text-[hsl(var(--payment-primary))]' 
                  : 'bg-[hsl(var(--payment-manual)/0.1)] text-[hsl(var(--payment-manual))]'
              }`}>
                {getMethodIcon(method.code)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground">{method.name}</h3>
                  <Badge variant="outline" className="text-xs capitalize">
                    {method.type}
                  </Badge>
                </div>
                {config.currencies && (
                  <p className="text-xs text-muted-foreground mt-2">
                    Supports: {config.currencies.join(', ').toUpperCase()}
                  </p>
                )}
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default PaymentMethodSelector;