import React from 'react';
import type { ComponentType } from 'react';

type CardProps = {
  className?: string;
};

type DensityWrappedCard<T extends CardProps> = ComponentType<T> & {
  __hasCardDensity?: true;
  displayName?: string;
  name?: string;
};

/** Adds shared Small/Medium/Large container-query behavior to any industry card. */
export function withCardDensity<T extends CardProps>(
  Card: ComponentType<T>,
  displayName = (Card as DensityWrappedCard<T>).displayName
    || (Card as DensityWrappedCard<T>).name
    || 'Card',
) {
  const DensityCard = Card as DensityWrappedCard<T>;
  if (DensityCard.__hasCardDensity) return DensityCard;

  const ResponsiveCard = ({ className = '', ...props }: T) => {
    const frameClassName = className
      .split(' ')
      .filter(token => !token.startsWith('vm-card-size-'))
      .join(' ');

    return (
      <div className={`card-density-frame h-full w-full ${frameClassName}`}>
        <Card {...(props as T)} className={`card-density finance-card h-full w-full ${className}`} />
      </div>
    );
  };

  ResponsiveCard.displayName = `Responsive(${displayName})`;
  ResponsiveCard.__hasCardDensity = true as const;
  return ResponsiveCard;
}
