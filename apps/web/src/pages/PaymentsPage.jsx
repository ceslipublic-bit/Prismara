import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import PaymentMethodSelector from '@/components/PaymentMethodSelector.jsx';
import PaymentCheckout from '@/components/PaymentCheckout.jsx';
import { Card } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

const PaymentsPage = () => {
  const { language, t } = useLanguage();
  const [selectedMethod, setSelectedMethod] = useState(null);
  
  // Dummy order for demonstration purposes on this standalone page
  const [demoOrder] = useState({
    id: 'demo_' + Math.random().toString(36).substr(2, 9),
    total_amount: 49.99,
    currency: 'usd'
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-20 min-h-[80vh]">
      <Helmet>
        <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'} />
      </Helmet>
      
      <div className="mb-10 text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3 text-foreground">
          {t('donation_title')}
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {t('donation_text')}
        </p>
      </div>

      <div className="space-y-8">
        <PaymentMethodSelector 
          selectedMethod={selectedMethod} 
          onSelect={setSelectedMethod} 
        />

        {selectedMethod && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-8">
            <Card className="p-6 md:p-8 border-border/50 bg-muted/10 shadow-sm">
              <div className="mb-6 pb-4 border-b flex items-center justify-between">
                <h2 className="text-xl font-semibold">{t('process_payment')}</h2>
                <span className="text-sm font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">
                  {t('demo_amount')}: $49.99
                </span>
              </div>
              <PaymentCheckout 
                order={demoOrder} 
                method={selectedMethod} 
                onCancel={() => setSelectedMethod(null)} 
              />
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentsPage;