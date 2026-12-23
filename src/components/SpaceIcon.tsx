import React from 'react';

export function isImageIcon(icon?: string): boolean {
  if (!icon) return false;
  return /^(?:\.\/|\/|https?:\/\/|data:image\/)/i.test(icon.trim());
}

interface SpaceIconProps {
  icon?: string;
  alt?: string;
  fallback?: string;
  className?: string;
  imgClassName?: string;
}

export const SpaceIcon: React.FC<SpaceIconProps> = ({
  icon,
  alt = '',
  fallback = '📚',
  className = '',
  imgClassName = 'w-full h-full object-cover rounded-md',
}) => {
  const val = icon?.trim() || fallback;
  if (isImageIcon(val)) {
    return <img src={val} alt={alt} className={imgClassName} />;
  }
  return <span className={className}>{val}</span>;
};
