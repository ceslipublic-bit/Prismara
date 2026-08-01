import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const PRESET_AMOUNTS = [1, 2, 5, 10];

const DonationAmountSelector = ({ amount, setAmount }) => {
  const handleCustomAmountChange = (e) => {
    const val = e.target.value;
    if (val === '' || Number(val) >= 0) {
      setAmount(val);
    }
  };

  return (
    <div className="w-full space-y-4">
      <label htmlFor="custom-amount" className="text-sm font-medium text-foreground block text-center sm:text-left">
        Select Amount (USD)
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {PRESET_AMOUNTS.map((preset) => (
          <Button
            key={preset}
            type="button"
            variant={Number(amount) === preset ? 'default' : 'outline'}
            onClick={() => setAmount(preset.toString())}
            className={`touch-target rounded-xl font-medium transition-all h-12 ${
              Number(amount) === preset 
                ? 'bg-primary text-primary-foreground shadow-md scale-105 ring-2 ring-primary ring-offset-2 ring-offset-background' 
                : 'hover:bg-secondary hover:text-foreground'
            }`}
          >
            ${preset}
          </Button>
        ))}
        <div className="relative col-span-2 sm:col-span-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium">$</span>
          <Input
            id="custom-amount"
            name="customAmount"
            type="number"
            min="1"
            step="1"
            placeholder="Custom"
            value={PRESET_AMOUNTS.includes(Number(amount)) ? '' : amount}
            onChange={handleCustomAmountChange}
            className="touch-target pl-7 w-full h-12 rounded-xl bg-background border-border text-foreground focus-visible:ring-primary"
          />
        </div>
      </div>
      {Number(amount) < 1 && amount !== '' && (
        <p className="text-xs text-destructive text-center sm:text-left">Minimum amount is $1.00</p>
      )}
    </div>
  );
};

export default DonationAmountSelector;