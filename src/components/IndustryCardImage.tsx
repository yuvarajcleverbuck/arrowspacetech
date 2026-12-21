import React from 'react';
import { FallbackImage } from './FallbackImage';

export interface IndustryCardImageProps {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  industryName: string;
  sectorTag?: string;
  icon: React.ReactNode;
}

export const IndustryCardImage: React.FC<IndustryCardImageProps> = ({
  src,
  fallbackSrc,
  alt,
  industryName,
  sectorTag,
  icon,
}) => {
  return (
    <FallbackImage
      src={src}
      fallbackSrc={fallbackSrc}
      alt={alt}
      title={industryName}
      subtitle={sectorTag}
      icon={icon}
      containerClassName="aspect-[16/10] w-full bg-[#142D49] overflow-hidden"
      imgClassName="w-full h-full object-cover group-hover:scale-[1.035] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none"
      loading="lazy"
      fallbackTestId="industry-image-fallback"
    />
  );
};
