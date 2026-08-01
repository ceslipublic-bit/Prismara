import React, { useState } from 'react';
import apiServerClient from '@/lib/apiServerClient.js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Copy, CheckCircle2, Loader2, Bitcoin } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const CryptoInstructions = ({ paymentId, amount, currency, instructions, orderId, onCancel }) => {
  const [txHash, setTxHash] = useState('');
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
    if (!txHash.trim()) {
      toast.error('Please enter the transaction hash');
      return;
    }

    setIsConfirming(true);
    try {
      const response = await apiServerClient.fetch('/payments/manual/crypto/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          paymentId, 
          txHash, 
          amount,
          network: instructions.network 
        })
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
          <Bitcoin className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">Cryptocurrency Payment</h3>
          <p className="text-sm text-muted-foreground">Send exact amount to the wallet address below.</p>
        </div>
      </div>

      <div className="grid gap-4">
        <div className="bg-muted/50 p-4 rounded-lg space-y-4">
          {[
            { label: 'Network', value: instructions.network, id: 'net' },
            { label: 'Amount to Send', value: `${amount} ${currency.toUpperCase()}`, id: 'amt', highlight: true },
            { label: 'Wallet Address', value: instructions.walletAddress, id: 'wallet', highlight: true, breakAll: true },
            { label: 'Reference', value: instructions.reference, id: 'ref' }
          ].map((item) => (
            item.value && (
              <div key={item.id} className={`flex ${item.breakAll ? 'flex-col items-start' : 'items-center justify-between'} gap-2`}>
                <span className="text-sm text-muted-foreground min-w-[120px]">{item.label}</span>
                <div className={`flex items-center gap-2 ${item.breakAll ? 'w-full justify-between bg-background p-2 rounded border mt-1' : 'flex-1 justify-end'}`}>
                  <span className={`text-sm font-medium ${item.highlight ? 'text-primary font-bold' : 'text-foreground'} ${item.breakAll ? 'break-all' : ''}`}>
                    {item.value}
                  </span>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 shrink-0" 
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
          <Label htmlFor="txHash">I have sent the funds. Here is the Transaction Hash (TxID):</Label>
          <Input 
            id="txHash" 
            name="txHash"
            placeholder="0x..." 
            value={txHash}
            onChange={(e) => setTxHash(e.target.value)}
            className="bg-background font-mono text-sm"
          />
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="flex-1" onClick={onCancel} disabled={isConfirming}>
            Cancel
          </Button>
          <Button 
            className="flex-1 bg-[hsl(var(--payment-manual))] text-[hsl(var(--payment-manual-foreground))] hover:bg-[hsl(var(--payment-manual)/0.9)]" 
            onClick={handleConfirm} 
            disabled={isConfirming || !txHash.trim()}
          >
            {isConfirming ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            Confirm Transfer
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CryptoInstructions;