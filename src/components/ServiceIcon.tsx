import React from 'react';
import {
  Globe,
  Layers,
  Palette,
  Share2,
  Ship,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import type { ServiceItem } from '../types';

export const ServiceIcon: React.FC<{ name: ServiceItem['iconName']; className?: string }> = ({
  name,
  className = 'w-5 h-5',
}) => {
  switch (name) {
    case 'Globe':
      return <Globe className={className} />;
    case 'Smartphone':
      return <Smartphone className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Share2':
      return <Share2 className={className} />;
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'ShoppingBag':
      return <ShoppingBag className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    case 'Ship':
      return <Ship className={className} />;
    default:
      return <Globe className={className} />;
  }
};
