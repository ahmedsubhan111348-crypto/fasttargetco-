import React from 'react';
import { PhotoFrame } from './PhotoFrame';
import { IMAGE_CONFIG } from '../data/imageConfig';
import type { ServiceItem } from '../types';

interface ServiceArtworkProps {
  service: ServiceItem;
  compact?: boolean;
}

export const ServiceArtwork: React.FC<ServiceArtworkProps> = ({ service, compact = false }) => {
  const asset = IMAGE_CONFIG.services[service.id] || IMAGE_CONFIG.hero.team;

  return (
    <PhotoFrame
      asset={asset}
      aspectClass={compact ? 'h-36 sm:h-40' : 'h-44 sm:h-48'}
      caption={service.category}
      secondaryTag={service.timeline}
    />
  );
};
