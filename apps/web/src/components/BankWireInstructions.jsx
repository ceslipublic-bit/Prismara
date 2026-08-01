import React, { useState } from 'react';
import apiServerClient from '@/lib/apiServerClient.js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Copy, CheckCircle2, Loader2, Building2 } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const BankWireInstructions = ({ paymentId, amount, currency, instructions, orderId, onCancel }) => {
  const [transactionId, setTransactionId] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const navigate = useNavigate();

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
    toast.success('Copied to clipboard');
  };

  const handleConfirm = async () => {
    if (!transactionId.trim()) {
      toast.error('Please enter a transaction reference number');
      return;
    }

    setIsConfirming(true);
    try {
      const response = await apiServerClient.fetch('/payments/manual/bank-wire/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId, transactionId, amount })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to confirm payment');
      }

      toast.success('Payment confirmation submitted for review');
      navigate(`/payment-success/${orderId}`);
    } catch (error) {
      console.error('Confirmation error:', error);
      toast.error(error.message);
      setIsConfirming(false);
    }
  };

  if (!instructions) return null;

  return (
    <div className="space-y-8 bg-card p-6 md:p-8 rounded-xl border shadow-sm">
      <div className="flex items-center gap-4 border-b pb-6">
        <div className="w-12 h-12 bg-[hsl(var(--payment-manual)/0.1)] text-[hsl(var(--payment-manual))] rounded-full flex items-center justify-center">
          <Building2 className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">Bank Wire Transfer</h3>
          <p className="text-sm text-muted-foreground">Please transfer the exact amount to the account below.</p>
        </div>
      </div>

      <div className="grid gap-4">
        <div className="bg-muted/50 p-4 rounded-lg space-y-4">
          {[
            { label: 'Bank Name', value: instructions.bankName, id: 'bank' },
            { label: 'Account Name', value: instructions.accountName, id: 'name' },
            { label: 'Account Number', value: instructions.accountNumber, id: 'acc' },
            { label: 'Routing / SWIFT', value: instructions.routingNumber, id: 'route' },
            { label: 'Reference (IMPORTANT)', value: instructions.reference, id: 'ref', highlight: true },
            { label: 'Amount to Send', value: `${amount} ${currency.toUpperCase()}`, id: 'amt', highlight: true }
          ].map((item) => (
            item.value && (
              <div key={item.id} className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground min-w-[120px]">{item.label}</span>
                <div className="flex items-center gap-2 flex-1 justify-end">
                  <span className={`text-sm font-medium ${item.highlight ? 'text-primary font-bold' : 'text-foreground'}`}>
                    {item.value}
                  </span>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8" 
                    onClick={() => handleCopy(item.value, item.id)}
                  >
                    {copiedField === item.id ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            )
          ))}
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t">
        <div className="space-y-2">
          <Label htmlFor="txId">I have made the transfer. Here is my transaction reference:</Label>
          <Input 
            id="txId" 
            name="txId"
            placeholder="e.g. TXN-987654321" 
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
            className="bg-background"
          />
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="flex-1" onClick={onCancel} disabled={isConfirming}>
            Cancel
          </Button>
          <Button 
            className="flex-1 bg-[hsl(var(--payment-manual))] text-[hsl(var(--payment-manual-foreground))] hover:bg-[hsl(var(--payment-manual)/0.9)]" 
            onClick={handleConfirm} 
            disabled={isConfirming || !transactionId.trim()}
          >
            {isConfirming ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            Confirm Payment Sent
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BankWireInstructions;