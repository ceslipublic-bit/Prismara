import React from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { CreditCard, Bitcoin } from 'lucide-react';

const PaymentMethodTabs = ({ activeTab, onTabChange, stripeContent, cryptoContent }) => {
  return (
    <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
      <TabsList className="grid w-full grid-cols-2 h-14 rounded-xl bg-secondary/50 p-1">
        <TabsTrigger 
          value="card" 
          className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm text-sm font-medium transition-all"
        >
          <CreditCard className="w-4 h-4 mr-2" />
          Pay with Card
        </TabsTrigger>
        <TabsTrigger 
          value="crypto" 
          className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm text-sm font-medium transition-all"
        >
          <Bitcoin className="w-4 h-4 mr-2" />
          Pay with Crypto
        </TabsTrigger>
      </TabsList>
      <div className="mt-6">
        <TabsContent value="card" className="m-0 animate-in fade-in duration-300">
          {stripeContent}
        </TabsContent>
        <TabsContent value="crypto" className="m-0 animate-in fade-in duration-300">
          {cryptoContent}
        </TabsContent>
      </div>
    </Tabs>
  );
};

export default PaymentMethodTabs;