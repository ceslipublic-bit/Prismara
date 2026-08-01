import React from 'react';
import { ShieldCheck, ExternalLink, Clock, AlertTriangle } from 'lucide-react';

const SafeScanVerification = ({ crypto }) => {
  if (!crypto) return null;

  return (
    <div className="bg-secondary/30 rounded-xl p-4 md:p-5 border border-border/50 text-sm space-y-4">
      <div className="flex items-center gap-2 text-foreground font-medium border-b border-border/50 pb-2">
        <ShieldCheck className="w-4 h-4 text-green-500" />
        <h3>Safe Scan & Verification</h3>
      </div>
      
      <div className="space-y-3 text-muted-foreground">
        <p className="leading-relaxed">
          All transactions are processed on the public <strong className="text-foreground">{crypto.network}</strong> blockchain. 
          This ensures complete transparency and security for your donation.
        </p>
        
        <ul className="space-y-2">
          <li className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>Always double-check the wallet address before sending. Crypto transactions are irreversible.</span>
          </li>
          <li className="flex items-start gap-2">
            <Clock className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Confirmation times vary by network (usually 1-10 minutes).</span>
          </li>
        </ul>
      </div>

      <a 
        href={crypto.explorer} 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-primary hover:text-primary/80 transition-colors font-medium mt-2"
      >
        Verify on Block Explorer
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  );
};

export default SafeScanVerification;