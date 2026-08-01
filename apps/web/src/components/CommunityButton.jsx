import React from 'react';
import SplashArtButton from './SplashArtButton.jsx';
import { Sparkles } from 'lucide-react';

// Refactored to act as a specialized wrapper around SplashArtButton
// maintaining its original API but upgrading its visual language
const CommunityButton = ({ label = 'Community', to, onClick, className, icon = true }) => {
  return (
    <SplashArtButton
      to={to}
      onClick={onClick}
      label={label}
      variant="secondary"
      splashColor="purple"
      icon={icon ? Sparkles : undefined}
      className={className}
    />
  );
};

export default CommunityButton;