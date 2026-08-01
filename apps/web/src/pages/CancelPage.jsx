import React from 'react';
import { Link } from 'react-router-dom';
import { XCircle, ArrowLeft, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import SEOHead from '@/components/SEOHead.jsx';

const CancelPage = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 py-12 bg-background">
      <SEOHead title="Payment Cancelled | Prismara" description="Your payment was cancelled." />
      
      <Card className="max-w-md w-full p-8 md:p-12 flex flex-col items-center text-center space-y-6 border-border shadow-2xl">
        <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center text-destructive mb-2">
          <XCircle className="w-10 h-10" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-serif font-bold text-foreground">Payment Cancelled</h1>
          <p className="text-muted-foreground">
            Your checkout process was cancelled and no charges were made to your account.
          </p>
        </div>

        <div className="w-full p-4 bg-muted/50 rounded-xl text-sm text-left space-y-2">
          <p className="font-medium text-foreground">Need help?</p>
          <p className="text-muted-foreground">
            If you experienced an issue during checkout or have questions about payment methods, 
            please contact our support team.
          </p>
        </div>

        <div className="w-full flex flex-col gap-3 pt-4">
          <Button asChild className="w-full py-6 text-lg rounded-xl">
            <Link to="/">
              <Headphones className="w-5 h-5 mr-2" />
              Return to Music
            </Link>
          </Button>
          <Button asChild variant="outline" className="w-full py-6 text-lg rounded-xl">
            <Link to="/contact">
              Contact Support
            </Link>
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default CancelPage;